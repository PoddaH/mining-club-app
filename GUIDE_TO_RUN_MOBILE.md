# How to Run Your Mobile App (Expo Go)

Since you want to test the app as a **real mobile app** (not a website) without building APK/IPA files yet, the best way is to use **Expo Go**. This allows you to run the code from your computer directly on your phone.

## Prerequisites

1.  **On your Phone (Android or iOS):**
    -   Install the **Expo Go** app from the Google Play Store or Apple App Store.
    -   Make sure your phone and computer are on the **same Wi-Fi network**.

2.  **On your Computer:**
    -   Ensure **Node.js** is installed (you can download it from nodejs.org if missing).

## Step-by-Step Instructions

### 1. Open a Terminal
Open a command prompt or terminal on your computer (outside of Trae if the internal one is having issues) and navigate to the `mobile-app` folder inside your project.

```bash
cd mobile-app
```

### 2. Start the Development Server
Run the following command to start the Metro bundler:

```bash
npx expo start
```

*If you have trouble connecting later, try `npx expo start --tunnel` instead.*

### 3. Connect Your Phone
You will see a **QR Code** in the terminal.

-   **Android**: Open Expo Go and tap **"Scan QR Code"**. Scan the code on your screen.
-   **iOS**: Open the standard **Camera app** and scan the QR code. Tap the notification to open it in Expo Go.

### 4. Develop & Test
-   The app will load on your phone.
-   **Live Reload**: Whenever you save a file in Trae IDE, the app on your phone will automatically update instantly. This is perfect for trying out new features.
-   **Shake for Menu**: Shake your phone to open the developer menu (to reload manually or see logs).

## Troubleshooting

-   **"Network request failed" / Connection timed out**:
    -   Ensure both devices are on the exact same Wi-Fi.
    -   If that fails, stop the server (Ctrl+C) and run `npx expo start --tunnel`. This routes the connection through the internet, bypassing local network restrictions.

-   **npm/node not found**:
    -   This means Node.js is not installed or configured in your path. Please install the LTS version from [nodejs.org](https://nodejs.org/).
