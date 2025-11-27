export interface Event {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: string;
  date: string;
  time: string;
  endTime?: string;
  venue: string;
  address?: string;
  organizerId: string;
  organizerName: string;
  organizerContact?: string;
  maxCapacity: number;
  currentAttendees: number;
  registeredUsers?: string[];
  price: string;
  image?: string;
  requirements?: string[];
  speakers?: Speaker[];
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  registrationDeadline?: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
}

export interface Speaker {
  name: string;
  title: string;
  image?: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  registeredAt: string;
  qrPassId?: string;
  checkedIn?: boolean;
  checkedInAt?: string;
}

export interface QRPass {
  passId: string;
  eventId: string;
  userId: string;
  studentId?: string;
  studentName: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  category: string;
  generatedAt: string;
  validUntil: string;
}

