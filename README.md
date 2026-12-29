# Prospect — Expo starter

This starter wraps the current blue-and-white Prospect website in an Expo React Native application using a bundled WebView. The directory, campaign builder, per-email approval, Gmail compose handoff, tracker, contact CSV tools and athlete profile are retained. No internet connection is needed for the included directory and interface.

## Run it on an iPhone

1. Install Node.js LTS from https://nodejs.org/ and Expo Go on your iPhone.
2. Unzip this download to your Downloads folder.
3. On your Mac, open Terminal and run:

   ```sh
   cd ~/Downloads/Prospect-Expo
   bash setup.sh
   cd Prospect
   npx expo start
   ```

4. Keep the phone and Mac on the same Wi-Fi network, then scan the QR code with the iPhone camera. Open the result in Expo Go. If the LAN is blocked, try `npx expo start --tunnel`. This is a development preview, not an App Store distribution.

The setup script creates a standard blank Expo project with the current Expo SDK, installs Expo-compatible dependencies, and copies the Prospect source into it. Expo Go must support the SDK selected by create-expo-app. Internet access is required for installation. The Expo/iOS runtime has not been tested in this environment.

## Included files

- `web/`: the same updated website source used for the current Prospect interface.
- `build-web.mjs`: packages the web assets, removes the original prefilled athlete profile, adds mobile storage and sharing, and validates the embedded JavaScript syntax.
- `app-src/App.js`: the React Native shell and local-data, link-opening and file-sharing bridge.
- `app-src/web-content.js`: generated bundled web interface.
- `assets/prospect-icon.png`: blue/navy soccer app icon.
- `setup.sh`: initializes the Expo project without overwriting an existing Prospect folder.

## Use and share

Each installation starts with its own blank athlete profile; fill it in before drafting. Data is stored locally on that installation, not synced to a server. Share only the source ZIP with your buddy, not a private personal backup. Your existing web workspace can be moved into the mobile version using Player profile → Export full backup, then Restore full backup on your phone. Restoring replaces the mobile workspace; it does not merge or sync.

The bundled directory is a research checklist of 237 candidate programs and 25 published coach records, not a finished directory. Verify coach contacts before sending. Imported contacts need review. Approval is required for each draft; the app opens a Gmail compose URL after approval and you must send the email yourself. No mail is automatically sent. Sent status is manually confirmed. No Google OAuth, managed user accounts, central database, reply detection, or shared live sync are implemented.

## Future production release

To turn this starter into a shareable, fully connected product, add user authentication, a managed school and coach database, a backend with per-account access controls, Google OAuth and secure server-side Gmail API integration with approval enforcement, and an EAS development/release build. Complete and test the coach directory, local storage, backup import/export, Gmail handoff and approval flow on real devices. Use your own Apple Developer account and unique bundle identifier for App Store release.
