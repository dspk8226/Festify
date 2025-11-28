import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { BORDER_RADIUS, COLORS, SHADOWS, SPACING } from "../../src/theme/theme";
import { useAuth } from "@/hooks/useAuth";
import { CameraView, Camera } from "expo-camera";
import eventService from "@/services/eventService";
import { Event, EventRegistration } from "@/types/event";

interface ScanHistory {
  passId: string;
  studentId?: string;
  studentName: string;
  eventTitle: string;
  status: 'valid' | 'invalid' | 'already_checked_in';
  timestamp: string;
  checkedIn: boolean;
}

export default function QRScannerScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [scannedData, setScannedData] = useState<any>(null);
  const [event, setEvent] = useState<Event | null>(null);
  const [registration, setRegistration] = useState<EventRegistration | null>(null);
  const [validationStatus, setValidationStatus] = useState<'valid' | 'invalid' | 'already_checked_in' | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanHistory[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned || isValidating) return;

    setScanned(true);
    setIsValidating(true);
    setValidationStatus(null);

    try {
      // Parse QR code data
      let qrData: any;
      try {
        qrData = JSON.parse(data);
      } catch (parseError) {
        // Invalid JSON format
        Alert.alert(
          "Invalid QR Code",
          "This QR code is not a valid Festify event pass. Please scan a valid QR pass.",
          [
            {
              text: "OK",
              onPress: () => {
                setScanned(false);
                setIsValidating(false);
                setValidationStatus(null);
              }
            }
          ]
        );
        setValidationStatus('invalid');
        setIsValidating(false);
        return;
      }
      
      // Validate required fields
      if (!qrData.passId || !qrData.eventId || !qrData.userId) {
        Alert.alert(
          "Invalid QR Code",
          "This QR code is missing required information. Please scan a valid Festify event pass.",
          [
            {
              text: "OK",
              onPress: () => {
                setScanned(false);
                setIsValidating(false);
                setValidationStatus(null);
              }
            }
          ]
        );
        setValidationStatus('invalid');
        setIsValidating(false);
        return;
      }

      setScannedData(qrData);

      // Load event details - if event doesn't exist locally, use data from QR code
      let eventData: Event;
      try {
        eventData = await eventService.getEvent(qrData.eventId);
        setEvent(eventData);
        
        // Check if user is the organizer/admin of this event
        if (eventData.organizerId !== user?.id && user?.role !== 'admin') {
          Alert.alert(
            "Unauthorized Access",
            "You can only scan passes for events you organize. This QR pass is for an event you don't have access to.",
            [
              {
                text: "OK",
                onPress: () => {
                  setScanned(false);
                  setIsValidating(false);
                  setValidationStatus(null);
                  setScannedData(null);
                  setEvent(null);
                }
              }
            ]
          );
          setValidationStatus('invalid');
          setIsValidating(false);
          return;
        }
      } catch (error) {
        // Event not found locally - create a temporary event object from QR data
        // This allows verification even if event was created on another device
        eventData = {
          id: qrData.eventId,
          title: qrData.eventTitle || 'Unknown Event',
          description: '',
          category: '',
          date: qrData.eventDate || new Date().toISOString(),
          time: '',
          venue: '',
          organizerId: user?.id || '',
          organizerName: user?.name || 'Unknown',
          maxCapacity: 0,
          currentAttendees: 0,
          price: 'Free',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          status: 'upcoming',
        };
        setEvent(eventData);
        
        // For admin users, allow scanning even if event not found locally
        if (user?.role !== 'admin') {
          Alert.alert(
            "Event Not Found",
            "This event is not available on this device. Please ensure you're scanning the correct QR pass for an event you organize.",
            [
              {
                text: "OK",
                onPress: () => {
                  setScanned(false);
                  setIsValidating(false);
                  setValidationStatus(null);
                  setScannedData(null);
                  setEvent(null);
                }
              }
            ]
          );
          setValidationStatus('invalid');
          setIsValidating(false);
          return;
        }
      }

      // Validate the pass and check registration
      const validation = await validatePass(qrData, eventData);
      setValidationStatus(validation.status);
      setRegistration(validation.registration);

      // Add to scan history
      const historyItem: ScanHistory = {
        passId: qrData.passId,
        studentId: qrData.studentId,
        studentName: qrData.studentName || "Unknown",
        eventTitle: eventData.title,
        status: validation.status,
        timestamp: new Date().toISOString(),
        checkedIn: validation.registration?.checkedIn || false,
      };
      setScanHistory(prev => [historyItem, ...prev.slice(0, 9)]); // Keep last 10 scans

      if (validation.status === 'valid') {
        // Show success alert
        Alert.alert(
          "Valid Pass! ✅",
          `Student: ${qrData.studentName || qrData.studentId || "N/A"}\nEvent: ${eventData.title}\nStatus: Registered`,
          [
            {
              text: "Check In",
              onPress: () => handleCheckIn(qrData, validation.registration!),
            },
            {
              text: "OK",
              style: "cancel",
            },
          ]
        );
      } else if (validation.status === 'already_checked_in') {
        Alert.alert(
          "Already Checked In",
          `This attendee was already checked in.\nStudent: ${qrData.studentName || qrData.studentId || "N/A"}`,
          [{ text: "OK" }]
        );
      } else if (validation.status === 'invalid') {
        // Invalid pass - show specific error message
        const errorMessage = validation.message 
          ? `Invalid QR Pass: ${validation.message}`
          : "This QR pass is not valid for this event. Please verify the pass and try again.";
        
        Alert.alert(
          "Invalid QR Pass",
          errorMessage,
          [
            {
              text: "OK",
              onPress: () => {
                setScanned(false);
                setIsValidating(false);
                setValidationStatus(null);
                setScannedData(null);
                setEvent(null);
                setRegistration(null);
              }
            }
          ]
        );
      } else {
        // Fallback for any other status
        Alert.alert(
          "Invalid QR Pass",
          "This QR pass could not be validated. Please ensure you're scanning a valid Festify event pass.",
          [
            {
              text: "OK",
              onPress: () => {
                setScanned(false);
                setIsValidating(false);
                setValidationStatus(null);
                setScannedData(null);
                setEvent(null);
                setRegistration(null);
              }
            }
          ]
        );
      }
    } catch (error: any) {
      // Handle any unexpected errors
      console.error("QR Scan Error:", error);
      
      // Check if it's a network/API error
      if (error.message?.includes("network") || error.message?.includes("connect") || error.message?.includes("timeout")) {
        Alert.alert(
          "Connection Error",
          "Unable to verify the QR pass. Please check your connection and try again.",
          [
            {
              text: "OK",
              onPress: () => {
                setScanned(false);
                setIsValidating(false);
                setValidationStatus(null);
              }
            }
          ]
        );
      } else {
        // Generic invalid QR error
        Alert.alert(
          "Invalid QR Code",
          "Unable to process this QR code. Please ensure you're scanning a valid Festify event pass.",
          [
            {
              text: "OK",
              onPress: () => {
                setScanned(false);
                setIsValidating(false);
                setValidationStatus(null);
                setScannedData(null);
                setEvent(null);
                setRegistration(null);
              }
            }
          ]
        );
      }
      setValidationStatus('invalid');
    } finally {
      setIsValidating(false);
    }
  };

  const validatePass = async (qrData: any, eventData: Event): Promise<{
    status: 'valid' | 'invalid' | 'already_checked_in';
    registration: EventRegistration | null;
    message?: string;
  }> => {
    // Check if pass is for the correct event
    if (qrData.eventId !== eventData.id.toString()) {
      return {
        status: 'invalid',
        registration: null,
        message: 'Pass is for a different event',
      };
    }

    // Check if pass is expired
    if (qrData.validUntil) {
      const validUntil = new Date(qrData.validUntil);
      if (validUntil < new Date()) {
        return {
          status: 'invalid',
          registration: null,
          message: 'Pass has expired',
        };
      }
    }

    // Check if event date matches (allow same day or future)
    const eventDate = new Date(eventData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);
    
    if (eventDate < today) {
      return {
        status: 'invalid',
        registration: null,
        message: 'Event date has passed',
      };
    }

    // Check if user is registered for this event
    try {
      // Get all registrations for this event
      const eventRegistrations = await eventService.getEventRegistrations(eventData.id.toString());
      const registration = eventRegistrations.find(
        (reg) => reg.userId === qrData.userId
      );

      if (!registration) {
        // Registration not found locally - this can happen if registered on another device
        // For admin users, we'll create a temporary registration based on QR data
        // This allows verification even if registration was made on another device
        if (qrData.userId && qrData.passId) {
          // Create a temporary registration object for verification
          const tempRegistration: EventRegistration = {
            id: `temp_${qrData.passId}`,
            eventId: eventData.id.toString(),
            userId: qrData.userId,
            registeredAt: qrData.generatedAt || new Date().toISOString(),
            checkedIn: false,
            qrPassId: qrData.passId,
          };
          
          // Note: We can't check if already checked in without local registration data
          // But we can still validate the pass structure
          return {
            status: 'valid',
            registration: tempRegistration,
            message: 'Pass validated (registration not found locally - may be from another device)',
          };
        }
        
        return {
          status: 'invalid',
          registration: null,
          message: 'User is not registered for this event',
        };
      }

      // Check if already checked in
      if (registration.checkedIn) {
        return {
          status: 'already_checked_in',
          registration,
          message: 'Already checked in',
        };
      }

      return {
        status: 'valid',
        registration,
      };
    } catch (error) {
      // If we can't verify registration but have valid QR data, allow it for admin
      if (qrData.userId && qrData.passId) {
        const tempRegistration: EventRegistration = {
          id: `temp_${qrData.passId}`,
          eventId: eventData.id.toString(),
          userId: qrData.userId,
          registeredAt: qrData.generatedAt || new Date().toISOString(),
          checkedIn: false,
          qrPassId: qrData.passId,
        };
        return {
          status: 'valid',
          registration: tempRegistration,
          message: 'Pass validated (could not verify local registration)',
        };
      }
      
      return {
        status: 'invalid',
        registration: null,
        message: 'Could not verify registration',
      };
    }
  };

  const handleCheckIn = async (qrData: any, reg: EventRegistration) => {
    try {
      setIsValidating(true);
      
      // Check if this is a temporary registration (from another device)
      if (reg.id.startsWith('temp_')) {
        // For temporary registrations, we can't update the actual registration
        // but we can mark it as checked in locally for this session
        const tempCheckedIn: EventRegistration = {
          ...reg,
          checkedIn: true,
          checkedInAt: new Date().toISOString(),
        };
        
        // Update scan history
        setScanHistory(prev => 
          prev.map(item => 
            item.passId === qrData.passId 
              ? { ...item, checkedIn: true, status: 'valid' as const }
              : item
          )
        );

        setRegistration(tempCheckedIn);
        setValidationStatus('already_checked_in');

        Alert.alert(
          "Success ✅", 
          "Attendee checked in successfully!\n\nNote: Registration was not found locally. This check-in is recorded for this session only. For permanent check-in, ensure the event and registration exist on this device."
        );
        
        setTimeout(() => {
          resetScanner();
        }, 2000);
        return;
      }
      
      // Use the service method to check in
      const updatedRegistration = await eventService.checkInAttendee(reg.id);

      // Update scan history
      setScanHistory(prev => 
        prev.map(item => 
          item.passId === qrData.passId 
            ? { ...item, checkedIn: true, status: 'valid' as const }
            : item
        )
      );

      setRegistration(updatedRegistration);
      setValidationStatus('already_checked_in');

      Alert.alert("Success ✅", "Attendee checked in successfully!");
      
      // Auto-reset after 2 seconds
      setTimeout(() => {
        resetScanner();
      }, 2000);
    } catch (error: any) {
      console.error("Check-in error:", error);
      
      // Check if it's a network/API error
      if (error.message?.includes("network") || error.message?.includes("connect") || error.message?.includes("timeout")) {
        Alert.alert(
          "Connection Error",
          "Unable to check in the attendee. Please check your connection and try again.",
          [{ text: "OK" }]
        );
      } else if (error.message?.includes("not found") || error.message?.includes("404")) {
        Alert.alert(
          "Registration Not Found",
          "The registration for this attendee could not be found. Please verify the QR pass and try again.",
          [{ text: "OK" }]
        );
      } else {
        Alert.alert(
          "Check-In Failed",
          "Unable to check in the attendee. Please try again or verify the QR pass.",
          [{ text: "OK" }]
        );
      }
    } finally {
      setIsValidating(false);
    }
  };

  const resetScanner = () => {
    setScanned(false);
    setScannedData(null);
    setEvent(null);
    setRegistration(null);
    setValidationStatus(null);
    setIsValidating(false);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.message}>Requesting camera permission...</Text>
        </View>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <View style={styles.centerContent}>
          <MaterialCommunityIcons name="camera-off" size={64} color={COLORS.error} />
          <Text style={styles.message}>Camera permission is required</Text>
          <Text style={styles.subMessage}>Please enable camera access in settings</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>QR Pass Scanner</Text>
        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => setShowHistory(!showHistory)}
        >
          <MaterialCommunityIcons name="history" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {showHistory ? (
        /* Scan History View */
        <ScrollView style={styles.historyContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Recent Scans</Text>
            <TouchableOpacity onPress={() => setShowHistory(false)}>
              <Text style={styles.closeHistoryText}>Close</Text>
            </TouchableOpacity>
          </View>
          {scanHistory.length === 0 ? (
            <View style={styles.emptyHistory}>
              <MaterialCommunityIcons name="history" size={64} color={COLORS.textLight} />
              <Text style={styles.emptyHistoryText}>No scans yet</Text>
              <Text style={styles.emptyHistorySubtext}>Scan QR codes to see history</Text>
            </View>
          ) : (
            scanHistory.map((item, index) => (
              <View key={index} style={styles.historyItem}>
                <View style={styles.historyItemHeader}>
                  <View style={styles.historyItemInfo}>
                    <Text style={styles.historyItemName}>{item.studentName}</Text>
                    {item.studentId && (
                      <Text style={styles.historyItemId}>ID: {item.studentId}</Text>
                    )}
                  </View>
                  <View style={[
                    styles.statusBadge,
                    item.status === 'valid' && styles.statusBadgeValid,
                    item.status === 'invalid' && styles.statusBadgeInvalid,
                    item.status === 'already_checked_in' && styles.statusBadgeCheckedIn,
                  ]}>
                    <MaterialCommunityIcons 
                      name={
                        item.status === 'valid' ? "check-circle" :
                        item.status === 'invalid' ? "close-circle" :
                        "check-circle-outline"
                      } 
                      size={16} 
                      color="#fff" 
                    />
                    <Text style={styles.statusBadgeText}>
                      {item.checkedIn ? 'Checked In' : 
                       item.status === 'valid' ? 'Valid' :
                       item.status === 'invalid' ? 'Invalid' : 'Already In'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.historyItemEvent}>{item.eventTitle}</Text>
                <Text style={styles.historyItemTime}>{formatTime(item.timestamp)}</Text>
              </View>
            ))
          )}
        </ScrollView>
      ) : (
        <>
          {/* Scanner View */}
          <View style={styles.scannerContainer}>
            <CameraView
              style={StyleSheet.absoluteFillObject}
              facing="back"
              onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
              barcodeScannerSettings={{
                barcodeTypes: ['qr'],
              }}
            />
            
            {/* Overlay */}
            <View style={styles.overlay}>
              <View style={styles.scanArea}>
                <View style={styles.corner} />
                <View style={[styles.corner, styles.cornerTopRight]} />
                <View style={[styles.corner, styles.cornerBottomLeft]} />
                <View style={[styles.corner, styles.cornerBottomRight]} />
              </View>
            </View>

            {/* Instructions */}
            <View style={styles.instructions}>
              <Text style={styles.instructionText}>
                Position the QR code within the frame
              </Text>
            </View>
          </View>

          {/* Validation Status */}
          {isValidating && (
            <View style={styles.statusContainer}>
              <ActivityIndicator size="large" color={COLORS.primary} />
              <Text style={styles.statusText}>Validating pass...</Text>
            </View>
          )}

          {/* Scanned Info Card */}
          {scanned && scannedData && event && !isValidating && (
            <ScrollView style={styles.infoScrollContainer} showsVerticalScrollIndicator={false}>
              <View style={styles.infoContainer}>
                <View style={[
                  styles.infoCard,
                  validationStatus === 'valid' && styles.infoCardValid,
                  validationStatus === 'invalid' && styles.infoCardInvalid,
                  validationStatus === 'already_checked_in' && styles.infoCardCheckedIn,
                ]}>
                  {/* Status Header */}
                  <View style={styles.statusHeader}>
                    <MaterialCommunityIcons 
                      name={
                        validationStatus === 'valid' ? "check-circle" :
                        validationStatus === 'invalid' ? "close-circle" :
                        "alert-circle"
                      } 
                      size={32} 
                      color={
                        validationStatus === 'valid' ? COLORS.success :
                        validationStatus === 'invalid' ? COLORS.error :
                        COLORS.warning
                      } 
                    />
                    <Text style={[
                      styles.statusTitle,
                      validationStatus === 'valid' && styles.statusTitleValid,
                      validationStatus === 'invalid' && styles.statusTitleInvalid,
                      validationStatus === 'already_checked_in' && styles.statusTitleCheckedIn,
                    ]}>
                      {validationStatus === 'valid' ? 'Valid Pass' :
                       validationStatus === 'invalid' ? 'Invalid Pass' :
                       'Already Checked In'}
                    </Text>
                  </View>

                  {/* Pass Details */}
                  <View style={styles.detailsSection}>
                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons name="account" size={20} color={COLORS.primary} />
                      <View style={styles.detailContent}>
                        <Text style={styles.detailLabel}>Student Name</Text>
                        <Text style={styles.detailValue}>
                          {scannedData.studentName || scannedData.studentId || "N/A"}
                        </Text>
                      </View>
                    </View>

                    {scannedData.studentId && (
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="card-account-details" size={20} color={COLORS.primary} />
                        <View style={styles.detailContent}>
                          <Text style={styles.detailLabel}>Student ID</Text>
                          <Text style={styles.detailValue}>{scannedData.studentId}</Text>
                        </View>
                      </View>
                    )}

                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons name="calendar" size={20} color={COLORS.primary} />
                      <View style={styles.detailContent}>
                        <Text style={styles.detailLabel}>Event</Text>
                        <Text style={styles.detailValue}>{event.title}</Text>
                      </View>
                    </View>

                    <View style={styles.detailRow}>
                      <MaterialCommunityIcons name="qrcode" size={20} color={COLORS.primary} />
                      <View style={styles.detailContent}>
                        <Text style={styles.detailLabel}>Pass ID</Text>
                        <Text style={styles.detailValue}>{scannedData.passId}</Text>
                      </View>
                    </View>

                    {registration && (
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="clock" size={20} color={COLORS.primary} />
                        <View style={styles.detailContent}>
                          <Text style={styles.detailLabel}>Registered At</Text>
                          <Text style={styles.detailValue}>
                            {new Date(registration.registeredAt).toLocaleString()}
                          </Text>
                        </View>
                      </View>
                    )}

                    {registration?.checkedIn && registration.checkedInAt && (
                      <View style={styles.detailRow}>
                        <MaterialCommunityIcons name="check-circle" size={20} color={COLORS.success} />
                        <View style={styles.detailContent}>
                          <Text style={styles.detailLabel}>Checked In At</Text>
                          <Text style={styles.detailValue}>
                            {new Date(registration.checkedInAt).toLocaleString()}
                          </Text>
                        </View>
                      </View>
                    )}
                  </View>

                  {/* Action Buttons */}
                  {validationStatus === 'valid' && !registration?.checkedIn && (
                    <TouchableOpacity
                      style={styles.checkInButton}
                      onPress={() => handleCheckIn(scannedData, registration!)}
                      disabled={isValidating}
                    >
                      <MaterialCommunityIcons name="check-circle" size={20} color="#fff" />
                      <Text style={styles.checkInButtonText}>Check In Attendee</Text>
                    </TouchableOpacity>
                  )}

                  {validationStatus === 'already_checked_in' && (
                    <View style={styles.alreadyCheckedInBadge}>
                      <MaterialCommunityIcons name="check-circle" size={20} color={COLORS.success} />
                      <Text style={styles.alreadyCheckedInText}>Already Checked In</Text>
                    </View>
                  )}
                </View>
              </View>
            </ScrollView>
          )}

          {/* Action Buttons */}
          <View style={styles.actionContainer}>
            {scanned && (
              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetScanner}
              >
                <MaterialCommunityIcons name="refresh" size={20} color="#fff" />
                <Text style={styles.resetButtonText}>Scan Another</Text>
              </TouchableOpacity>
            )}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },
  message: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: SPACING.md,
    textAlign: "center",
  },
  subMessage: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    textAlign: "center",
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    marginRight: SPACING.md,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    flex: 1,
  },
  historyButton: {
    padding: SPACING.xs,
  },
  scannerContainer: {
    flex: 1,
    position: "relative",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  scanArea: {
    width: 250,
    height: 250,
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: COLORS.primary,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    top: 0,
    left: 0,
  },
  cornerTopRight: {
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderLeftWidth: 0,
    top: 0,
    right: 0,
    left: "auto",
  },
  cornerBottomLeft: {
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderTopWidth: 0,
    bottom: 0,
    top: "auto",
  },
  cornerBottomRight: {
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    bottom: 0,
    right: 0,
    top: "auto",
    left: "auto",
  },
  instructions: {
    position: "absolute",
    bottom: 100,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  instructionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  statusContainer: {
    padding: SPACING.lg,
    alignItems: "center",
    backgroundColor: COLORS.card,
  },
  statusText: {
    marginTop: SPACING.md,
    fontSize: 16,
    color: COLORS.text,
    fontWeight: "600",
  },
  infoScrollContainer: {
    maxHeight: 400,
  },
  infoContainer: {
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },
  infoCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
  },
  infoCardValid: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
  },
  infoCardInvalid: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.error,
  },
  infoCardCheckedIn: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  statusHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  statusTitleValid: {
    color: COLORS.success,
  },
  statusTitleInvalid: {
    color: COLORS.error,
  },
  statusTitleCheckedIn: {
    color: COLORS.warning,
  },
  detailsSection: {
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.sm,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  checkInButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.success,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
    ...SHADOWS.sm,
  },
  checkInButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  alreadyCheckedInBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.backgroundSecondary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
  },
  alreadyCheckedInText: {
    color: COLORS.success,
    fontSize: 16,
    fontWeight: "600",
  },
  actionContainer: {
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
  },
  resetButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.lg,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  historyContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: SPACING.lg,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
  },
  closeHistoryText: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: "600",
  },
  emptyHistory: {
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.xl * 2,
  },
  emptyHistoryText: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: SPACING.md,
  },
  emptyHistorySubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
  historyItem: {
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    margin: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.sm,
  },
  historyItemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.sm,
  },
  historyItemInfo: {
    flex: 1,
  },
  historyItemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 2,
  },
  historyItemId: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  historyItemEvent: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: SPACING.xs,
  },
  historyItemTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
    gap: 4,
  },
  statusBadgeValid: {
    backgroundColor: COLORS.success,
  },
  statusBadgeInvalid: {
    backgroundColor: COLORS.error,
  },
  statusBadgeCheckedIn: {
    backgroundColor: COLORS.warning,
  },
  statusBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
