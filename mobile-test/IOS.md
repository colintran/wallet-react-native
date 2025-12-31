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

## Generate Release Build and Load to iPhone

Release builds are **standalone apps** that don't require Metro bundler. They work offline and can run independently after installation.

### Method 1: Quick Release Build via Expo CLI (Recommended)

**Fastest way to test a production-ready build on your device.**

#### Step 1: Build and Install Release Version
```bash
# Navigate to project root
cd /Users/trand/cloud/practice/wallet-react-native

# Build iOS release version and install to connected device
npx expo run:ios --configuration Release --device
```

This command will:
- ✅ Bundle JavaScript into the app
- ✅ Build in Release configuration
- ✅ Install to your connected iPhone
- ✅ Launch the app automatically

#### Step 2: Verify Standalone Operation
```bash
# After app launches, you can:
# 1. Close terminal (Ctrl+C) ✅
# 2. Disconnect iPhone ✅
# 3. Turn off Mac ✅
# 4. Reopen app on iPhone - it still works! ✅
```

**Advantages:**
- ⚡ Fast (2-5 minutes)
- 🎯 One command does everything
- ✅ No manual Xcode configuration needed
- 🔄 Easy to rebuild and reinstall

---

### Method 2: Release Build via Xcode (Manual Control)

**For developers who want full control over the build process.**

#### Step 1: Prepare the Project
```bash
# Clean and prepare
cd /Users/trand/cloud/practice/wallet-react-native

# Clean Metro cache
npx expo start --clear
# Press Ctrl+C after cache clears

# Clean iOS build artifacts
cd ios
rm -rf build Pods Podfile.lock
pod install
cd ..
```

#### Step 2: Bundle JavaScript
```bash
# Create the JavaScript bundle for production
npx react-native bundle \
  --platform ios \
  --dev false \
  --entry-file index.js \
  --bundle-output ios/main.jsbundle \
  --assets-dest ios

# Verify bundle was created
ls -lh ios/main.jsbundle
```

#### Step 3: Configure Xcode for Release
```bash
# Open workspace
open ios/PersonalWalletManager.xcworkspace
```

**In Xcode:**
1. **Edit Scheme**
   - Menu: `Product` → `Scheme` → `Edit Scheme...` (or `Cmd + <`)
   - Select **"Run"** in left sidebar
   - Change **"Build Configuration"** to **"Release"**
   - Uncheck **"Debug executable"**
   - Click **"Close"**

2. **Verify Signing**
   - Select project in navigator (blue icon)
   - Select target: **PersonalWalletManager**
   - Tab: **"Signing & Capabilities"**
   - Ensure **"Automatically manage signing"** is checked
   - Team is selected

#### Step 4: Select Device and Build
1. **Select your iPhone** from device dropdown (top toolbar)
2. **Build and Run**: Press `Cmd + R` or click Play button
3. **Wait for build** (2-5 minutes first time)
4. **App launches on iPhone** - fully standalone!

#### Step 5: Trust Developer (First Time)
If prompted on iPhone:
- Go to: `Settings` → `General` → `VPN & Device Management`
- Tap your Apple ID → **Trust** → Confirm

#### Step 6: Verify Release Build
```bash
# Test that it's truly standalone:
# 1. Close Xcode ✅
# 2. Force quit app on iPhone (swipe up) ✅
# 3. Reopen app - it works without Metro! ✅
```

**Advantages:**
- 🎛️ Full control over build settings
- 🔍 Can inspect native code changes
- 📦 Creates archive for distribution
- ⚙️ Access to advanced Xcode features

---

### Method 3: Production Build via EAS (For Distribution)

**Best for sharing with testers or preparing for App Store submission.**

#### Step 1: Install and Configure EAS
```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to Expo account
eas login

# Configure EAS for your project (if not already done)
eas build:configure
```

#### Step 2: Build Production .ipa File
```bash
# Build on EAS servers (recommended)
eas build --profile production --platform ios

# Or build locally (faster, but requires Mac)
eas build --profile production --platform ios --local
```

**What happens:**
- ☁️ Builds on Expo's servers (or locally)
- ⏱️ Takes 10-20 minutes
- 📦 Generates `.ipa` file
- 🔐 Handles code signing automatically
- ✅ Production-ready build

#### Step 3: Install .ipa to iPhone

**Option A: Via Xcode Devices**
```bash
# After build completes, download the .ipa file
# Usually named: build-XXXXXXXXXXXXX.ipa

# Install using Xcode:
# 1. Connect iPhone via USB
# 2. Open Xcode: Window → Devices and Simulators
# 3. Select your iPhone in left sidebar
# 4. Click "+" under "Installed Apps" section
# 5. Browse and select the .ipa file
# 6. App installs and appears on iPhone home screen
```

**Option B: Via TestFlight (Best for Multiple Testers)**
```bash
# Submit to TestFlight
eas submit --platform ios

# Follow prompts to select build
# Testers receive notification via TestFlight app
# No cable needed - install over the air!
```

**Option C: Drag and Drop in Finder** (macOS Catalina+)
```bash
# 1. Connect iPhone
# 2. Open Finder
# 3. Select iPhone in sidebar
# 4. Drag .ipa file to iPhone window
# 5. App installs automatically
```

#### Step 4: Launch App on iPhone
1. Trust developer if prompted (Settings → General → VPN & Device Management)
2. Launch app from home screen
3. ✅ Fully standalone - works without any connection!

**Advantages:**
- 🌐 Can build without Mac (EAS servers)
- 👥 Easy to share with testers via TestFlight
- 🚀 App Store ready
- 📊 Build logs and artifacts stored in cloud
- 🔄 Reproducible builds

---

## Comparison of Release Build Methods

| Feature | Method 1: Expo CLI | Method 2: Xcode | Method 3: EAS |
|---------|-------------------|-----------------|---------------|
| **Speed** | ⚡ Fast (2-5 min) | ⚡ Fast (1-3 min) | 🐌 Slow (10-20 min) |
| **Ease** | ✅ Very Easy | 🟡 Medium | ✅ Easy |
| **One Command** | ✅ Yes | ❌ No | ✅ Yes |
| **Requires Xcode** | ✅ Yes | ✅ Yes | ❌ No (cloud) |
| **Distribution** | ❌ Single device | 🟡 Manual | ✅ TestFlight |
| **Best For** | Quick testing | Full control | Team testing |

---

## After Building: Verify Release Mode

**How to confirm your app is a true release build:**

1. **Close all terminals** (Metro should not be running)
2. **Disconnect iPhone** from Mac (if desired)
3. **Force quit app** on iPhone (swipe up from app switcher)
4. **Reopen app** on iPhone

**✅ Success indicators:**
- App launches immediately
- No "connecting to Metro" message
- Works without WiFi connection
- No developer menu appears when shaking device
- Smooth performance (no debug overhead)

**❌ If app crashes:**
- Still using Debug configuration
- JavaScript bundle not embedded
- Need to rebuild following steps above

---

## Troubleshooting Release Builds

### Issue 1: "No bundle URL present" in Release Build

**Cause:** JavaScript bundle wasn't embedded in app

**Solution:**
```bash
# Re-bundle JavaScript
npx react-native bundle \
  --platform ios \
  --dev false \
  --entry-file index.js \
  --bundle-output ios/main.jsbundle \
  --assets-dest ios

# Verify it was created
ls -lh ios/main.jsbundle

# Rebuild in Xcode
```

### Issue 2: App Crashes on Launch (Release Only)

**Cause:** Missing native modules or misconfigured build

**Solution:**
```bash
# Clean everything
cd ios
rm -rf build Pods Podfile.lock
pod install
cd ..

# Rebuild
npx expo run:ios --configuration Release --device
```

### Issue 3: Xcode Still Building in Debug Mode

**Cause:** Build configuration not switched to Release

**Solution:**
1. In Xcode: `Product` → `Clean Build Folder` (Cmd + Shift + K)
2. `Product` → `Scheme` → `Edit Scheme`
3. Under "Run" → Set "Build Configuration" to **"Release"**
4. Close scheme editor
5. Rebuild (Cmd + R)

### Issue 4: EAS Build Fails

**Solution:**
```bash
# Check EAS configuration
cat eas.json

# View build logs
eas build:list

# Try local build to debug
eas build --profile production --platform ios --local
```

---

## Development vs Release: Key Differences

| Aspect | Debug Build | Release Build |
|--------|-------------|---------------|
| **Metro Required** | ✅ Yes | ❌ No |
| **JavaScript** | Loaded from Metro | Bundled in app |
| **Performance** | Slower (dev tools) | Faster (optimized) |
| **Developer Menu** | ✅ Shake device | ❌ Disabled |
| **Hot Reload** | ✅ Enabled | ❌ Disabled |
| **Console Logs** | ✅ Visible | 🟡 Hidden/reduced |
| **Code Signing** | Development cert | Distribution cert |
| **File Size** | Larger | Smaller (minified) |
| **Use Case** | Active development | Testing/Production |

---

## Recommended Release Build Workflow

For most developers, I recommend this workflow:

1. **Daily Development**: Use debug builds with Metro
   ```bash
   npx expo start --dev-client
   # Build in Xcode or: npx expo run:ios --device
   ```

2. **Weekly Testing**: Quick release builds
   ```bash
   npx expo run:ios --configuration Release --device
   ```

3. **Team Testing**: EAS builds with TestFlight
   ```bash
   eas build --profile production --platform ios
   eas submit --platform ios
   ```

4. **Production**: Final EAS build for App Store
   ```bash
   eas build --profile production --platform ios
   eas submit --platform ios
   ```

---

## Next Steps After Release Build

### For Personal Testing
✅ You're done! Use the app normally on your iPhone

### For Team Distribution
```bash
# Build and submit to TestFlight
eas build --profile production --platform ios
eas submit --platform ios

# Share TestFlight link with testers
```

### For App Store Submission
```bash
# Ensure app metadata is ready in App Store Connect
# Build production version
eas build --profile production --platform ios

# Submit for review
eas submit --platform ios
```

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
