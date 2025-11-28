# 🚀 Festify Setup Instructions

## Cross-Device Event Synchronization

To make events visible across all devices (admin phone, student phone, etc.), you need to run the backend server.

### Step 1: Start the Backend Server

Open a terminal in the project root and run:

```bash
npm run server
```

You should see output like:
```
🎉 Festify API Server Running!
📍 Local:   http://localhost:4000/api
🌐 Network: http://192.168.1.100:4000/api
```

**Note the Network URL** - you'll need this for Step 2.

### Step 2: Configure API URL for Mobile Devices

The server is now running and accessible on your local network. However, mobile devices need to use your computer's IP address instead of `localhost`.

#### Option A: Set Environment Variable (Recommended)

1. Find your computer's IP address from the server output (e.g., `192.168.1.100`)
2. Create a `.env` file in the project root:
   ```
   EXPO_PUBLIC_API_URL=http://192.168.1.100:4000/api
   ```
3. Restart your Expo app

#### Option B: Update constants/api.ts

If you prefer, you can directly update `constants/api.ts`:

```typescript
const DEFAULT_BASE = 'http://192.168.1.100:4000/api'; // Replace with your IP
```

### Step 3: Ensure All Devices Are on the Same Network

- Admin phone and student phone must be connected to the same Wi-Fi network
- The computer running the server must also be on the same network

### Step 4: Test Cross-Device Sync

1. **On Admin Phone:**
   - Create a new event
   - Event is saved to the server

2. **On Student Phone:**
   - Open the Events screen
   - Pull to refresh if needed
   - The event created on admin phone should now be visible!

### Troubleshooting

**Events still not visible?**
- Check that the server is running (`npm run server`)
- Verify both devices are on the same Wi-Fi network
- Check the API URL in `constants/api.ts` matches your computer's IP
- Try restarting the Expo app on both devices

**Connection errors / "Login Failed: Unexpected error occurred"?**
- **Most Common Issue**: Server is not running
  - Open a terminal and run: `npm run server`
  - You should see: "🎉 Festify API Server Running!"
  - Keep this terminal open while using the app

- **Network Connection Issues**:
  - Make sure your firewall allows connections on port 4000
  - Verify the IP address is correct (check server output)
  - Try accessing `http://YOUR_IP:4000/api/events` in a browser to test
  - For physical devices, use your computer's IP address, not `localhost`

- **API URL Configuration**:
  - Physical devices need the network IP (e.g., `http://192.168.1.100:4000/api`)
  - Emulators can use `localhost` or `10.0.2.2` (Android)
  - Check `constants/api.ts` to verify the base URL

- **Still having issues?**
  - Check the server terminal for error messages
  - Verify both devices are on the same Wi-Fi network
  - Try restarting the server and the Expo app

**Server not starting?**
- Make sure Node.js is installed
- Check that port 4000 is not already in use
- Verify all server files exist in the `server/` directory

### Switching Back to Mock Mode

If you want to use local storage instead (no server needed, but no cross-device sync):

1. Set `USE_MOCK = true` in:
   - `services/eventService.ts`
   - `services/authService.ts`

2. Restart your Expo app

---

**Note:** The server stores all data in `server/data.json`. This file is shared across all devices connecting to the server, enabling true cross-device synchronization.

