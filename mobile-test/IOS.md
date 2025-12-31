# iOS Development Guide - Loading App to iPhone via Xcode

## Overview
This guide will help you load and test the Personal Wallet Manager app on your physical iPhone device using Xcode.

## Prerequisites

### 1. System Requirements
- macOS with Xcode installed (Xcode 14.0 or later recommended)
- iPhone with iOS 13.0 or later
- Lightning/USB-C cable to connect iPhone to Mac
- Apple Developer Account (free account works for development)

### 2. Software Setup
Ensure you have the following installed:
```bash
# Check Node.js version (should be 16.x or later)
node --version

# Check if Xcode Command Line Tools are installed
xcode-select --version

# Check CocoaPods installation
pod --version
```

If any are missing:
```bash
# Install Xcode Command Line Tools
xcode-select --install

# Install CocoaPods (if not installed)
sudo gem install cocoapods
```

## Step 1: Prepare the Project

### 1.1 Install Dependencies
```bash
# Navigate to project directory
cd /Users/trand/cloud/practice/wallet-react-native

# Install Node.js dependencies
npm install

# Install iOS native dependencies
cd ios && pod install && cd ..
```

### 1.2 Prebuild iOS Native Code
Since this is an Expo project, generate the native iOS code:
```bash
# Generate iOS native project files
npx expo prebuild --platform ios
```

This creates/updates the `ios/` directory with the native Xcode project.

## Step 2: Configure Xcode

### 2.1 Open Project in Xcode
```bash
# Open the workspace (not .xcodeproj)
open ios/PersonalWalletManager.xcworkspace
```

**Important**: Always open the `.xcworkspace` file, not the `.xcodeproj` file, as CocoaPods dependencies require the workspace.

### 2.2 Configure Signing & Capabilities

1. **Select Project in Navigator**
   - In Xcode's left sidebar, click on the project name (PersonalWalletManager)

2. **Select Target**
   - Click on the "PersonalWalletManager" target under TARGETS

3. **Configure Signing**
   - Click on "Signing & Capabilities" tab
   - Check "Automatically manage signing"
   - Select your Team from dropdown (sign in with Apple ID if needed)
   - Bundle Identifier should be: `com.personalwalletmanager.app`

4. **Add Apple ID (if needed)**
   - Go to Xcode → Settings → Accounts
   - Click "+" and add your Apple ID
   - A free Apple Developer account is sufficient for device testing

### 2.3 Update Bundle Identifier (if needed)
If you encounter signing issues, you may need to use a unique bundle identifier:
- Change `com.personalwalletmanager.app` to something like `com.yourname.personalwalletmanager`
- Update this in both Xcode and `app.json`

## Step 3: Connect and Trust iPhone

### 3.1 Connect iPhone
1. Connect your iPhone to Mac via USB cable
2. Unlock your iPhone
3. If prompted "Trust This Computer?", tap **Trust**
4. Enter your iPhone passcode

### 3.2 Verify Device Connection
- In Xcode toolbar, you should see your iPhone name appear in the device dropdown
- It should show: "iPhone Name (iOS Version)"
- If you see "unavailable" or "preparing", wait for Xcode to process the device

## Step 4: Build and Run on iPhone

### 4.1 Select Your iPhone as Target
- In Xcode toolbar, click the device dropdown (next to the Play/Stop buttons)
- Select your physical iPhone from the list (not simulator)

### 4.2 Build and Run
1. Click the **Play** button (▶️) in Xcode toolbar, or press `Cmd + R`
2. Xcode will:
   - Build the project
   - Sign the app with your certificate
   - Install it on your iPhone
   - Launch the app

### 4.3 First Time Launch - Trust Developer
**Important**: The first time you run an app from a free Apple Developer account:

1. The app will install but **won't launch immediately**
2. On your iPhone, you'll see: "Untrusted Developer"
3. Go to: **Settings → General → VPN & Device Management**
4. Tap on your Apple ID under "Developer App"
5. Tap **Trust "[Your Apple ID]"**
6. Confirm by tapping **Trust**
7. Return to home screen and launch the app again

## Step 5: Alternative Method - Expo CLI

You can also use Expo's development build:

### 5.1 Start Metro Bundler
```bash
# In project root
npx expo start --dev-client
```

### 5.2 Run on Device
```bash
# In a new terminal, while Metro is running
npx expo run:ios --device
```

This will:
- Automatically detect your connected iPhone
- Build and install the app
- Launch with Expo development client for hot reloading

## Debugging

### Common Issues and Solutions

#### Issue 1: "Could not find iPhone"
**Solution**:
```bash
# List connected devices
xcrun xctrace list devices

# If device not showing, check cable connection
# Unlock iPhone and trust computer again
```

#### Issue 2: Code Signing Error
**Solution**:
- Open Xcode → Settings → Accounts
- Remove and re-add your Apple ID
- In project settings, uncheck then recheck "Automatically manage signing"
- Clean build folder: Product → Clean Build Folder (Cmd + Shift + K)

#### Issue 3: "iPhone is busy"
**Solution**:
- Wait for device processing to complete (shown in Xcode status bar)
- Try disconnecting and reconnecting iPhone
- Restart Xcode if issue persists

#### Issue 4: Build Failed - Missing Dependencies
**Solution**:
```bash
cd ios
rm -rf Pods Podfile.lock
pod install --repo-update
cd ..
```

#### Issue 5: Metro Bundler Port Conflict
**Solution**:
```bash
# Kill process on port 8081
lsof -ti:8081 | xargs kill -9

# Restart Metro
npx expo start
```

## Development Workflow

### Hot Reloading
Once the app is running on your iPhone:
- Shake your iPhone to open the Developer Menu
- Enable "Fast Refresh" for automatic code updates
- Changes to JS/TS code will reflect immediately without rebuilding

### Viewing Logs
In Xcode:
- Go to View → Debug Area → Activate Console (Cmd + Shift + Y)
- View console logs and errors in real-time

Or use Terminal:
```bash
# View iPhone logs
npx react-native log-ios
```

### Debugging with Flipper
```bash
# Install Flipper (if not already installed)
brew install --cask flipper

# Run Flipper
open /Applications/Flipper.app
```

Flipper will automatically detect your app and provide:
- Network inspector
- React DevTools
- Layout inspector
- Logs viewer

## Testing on Multiple Devices

### Register Multiple Devices
1. Connect second iPhone
2. In Xcode, select the new device from dropdown
3. Build and run (Cmd + R)
4. Repeat trust developer steps if needed

### Wireless Debugging (iOS 17+)
1. Connect iPhone via cable initially
2. In Xcode: Window → Devices and Simulators
3. Select your iPhone, check "Connect via network"
4. Disconnect cable - device will remain available wirelessly

## Production Build

When ready to test a production-like build:

```bash
# Create development build
eas build --profile development --platform ios

# Or create a release build
eas build --profile production --platform ios
```

Then install the generated `.ipa` file via Xcode or TestFlight.

## Useful Xcode Shortcuts

- `Cmd + R` - Build and Run
- `Cmd + .` - Stop Running App
- `Cmd + Shift + K` - Clean Build Folder
- `Cmd + B` - Build Only (don't run)
- `Cmd + Shift + Y` - Toggle Console
- `Cmd + Shift + O` - Quick Open (search files)

## Bundle Identifier Reference

Current bundle identifier: `com.personalwalletmanager.app`

If you need to change it, update in both:
1. Xcode: Project → Target → Signing & Capabilities
2. `app.json`: Under `expo.ios.bundleIdentifier`

## Additional Resources

- [Expo iOS Development](https://docs.expo.dev/workflow/ios-simulator/)
- [React Native Debugging](https://reactnative.dev/docs/debugging)
- [Xcode Documentation](https://developer.apple.com/documentation/xcode)
- [Apple Developer Program](https://developer.apple.com/programs/)

## Troubleshooting Checklist

Before asking for help, verify:
- [ ] iPhone is unlocked and connected
- [ ] "Trust This Computer" was accepted
- [ ] Developer app is trusted in iPhone Settings
- [ ] Xcode has valid signing certificate
- [ ] CocoaPods dependencies are installed
- [ ] Bundle identifier is unique and valid
- [ ] Xcode Command Line Tools are installed
- [ ] No other process is using port 8081

---

**Happy Testing! 🚀**

*Last Updated: December 31, 2025*
