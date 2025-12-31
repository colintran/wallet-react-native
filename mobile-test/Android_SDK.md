# Android SDK Setup Guide

This guide provides multiple options to set up Android development environment on macOS for React Native (Expo) projects.

---

## Option 1: Install Android Studio (Recommended)

This is the easiest way to get the Android SDK and emulator:

### Step 1: Install Android Studio

```bash
# Using Homebrew (recommended)
brew install --cask android-studio

# Or download from: https://developer.android.com/studio
```

### Step 2: Open Android Studio and Install SDK

1. Open **Android Studio**
2. Click **"More Actions"** > **"SDK Manager"**
3. In **SDK Platforms** tab, install:
   - ✅ Android 13.0 (Tiramisu) - API Level 33
   - ✅ Android 12.0 (S) - API Level 31
4. In **SDK Tools** tab, install:
   - ✅ Android SDK Build-Tools
   - ✅ Android Emulator
   - ✅ Android SDK Platform-Tools
   - ✅ Android SDK Command-line Tools
5. Click **Apply** and wait for installation

### Step 3: Set Environment Variables

Add these lines to your shell profile (`~/.zshrc` or `~/.bash_profile`):

```bash
# Open your shell profile
nano ~/.zshrc

# Add these lines:
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin

# Save (Ctrl+O, Enter, Ctrl+X)

# Reload shell configuration
source ~/.zshrc
```

### Step 4: Verify Installation

```bash
# Check Android SDK location
echo $ANDROID_HOME

# Check if adb is accessible
adb --version

# Check if emulator is accessible
emulator -list-avds
```

### Step 5: Create Android Virtual Device (AVD)

1. In Android Studio, click **"More Actions"** > **"Virtual Device Manager"**
2. Click **"Create Device"**
3. Select a device (e.g., **Pixel 5**)
4. Download a system image (e.g., **Tiramisu API 33**)
5. Click **Finish**

### Step 6: Run Your App on Android

```bash
# Start Expo development server
npm start

# Press 'a' to open Android emulator
# Or run directly:
npx expo run:android
```

---

## Option 2: Install Android SDK Only (Without Android Studio)

If you don't want the full Android Studio:

```bash
# Install Android command-line tools
brew install --cask android-commandlinetools

# Set ANDROID_HOME
export ANDROID_HOME=$HOME/Library/Android/sdk
mkdir -p $ANDROID_HOME

# Install SDK packages
sdkmanager "platform-tools" "platforms;android-33" "build-tools;33.0.0" "emulator"

# Create AVD from command line
avdmanager create avd -n Pixel_5_API_33 -k "system-images;android-33;google_apis;arm64-v8a"
```

**Note:** You still need to add environment variables to `~/.zshrc` as shown in Option 1, Step 3.

---

## Option 3: Use Physical Android Device

If you have an Android phone:

### Step 1: Enable Developer Mode on Phone

1. Go to **Settings** > **About Phone**
2. Tap **Build Number** 7 times
3. Go back to **Settings** > **Developer Options**
4. Enable **USB Debugging**

### Step 2: Install Platform Tools

```bash
brew install android-platform-tools

# Verify installation
adb --version
```

### Step 3: Connect Phone and Run

```bash
# Connect phone via USB
# Accept USB debugging prompt on phone

# Check if device is connected
adb devices

# Run app on device
npx expo run:android --device
```

---

## Quick Setup Script

Create and run this script to automate the setup:

```bash
# Create setup script
cat > setup-android.sh << 'EOF'
#!/bin/bash

echo "📱 Setting up Android development environment..."

# Install Android Studio
if ! command -v android-studio &> /dev/null; then
    echo "Installing Android Studio..."
    brew install --cask android-studio
fi

# Set environment variables
echo "Setting environment variables..."
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools

# Add to shell profile if not already present
if ! grep -q "ANDROID_HOME" ~/.zshrc; then
    echo "Adding to ~/.zshrc..."
    cat >> ~/.zshrc << 'ENVEOF'

# Android SDK
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
ENVEOF
fi

echo "✅ Setup complete!"
echo "Next steps:"
echo "1. Open Android Studio and install SDK components"
echo "2. Create an Android Virtual Device (AVD)"
echo "3. Run: source ~/.zshrc"
echo "4. Run: npm start (then press 'a')"
EOF

# Make executable and run
chmod +x setup-android.sh
./setup-android.sh
```

---

## Troubleshooting

### Issue: "ANDROID_HOME is set but does not exist"

```bash
# Create the directory
mkdir -p $HOME/Library/Android/sdk
```

### Issue: "No emulators found"

```bash
# List available system images
sdkmanager --list | grep system-images

# Install a system image
sdkmanager "system-images;android-33;google_apis;arm64-v8a"

# Create AVD
avdmanager create avd -n Pixel_5 -k "system-images;android-33;google_apis;arm64-v8a"
```

### Issue: "emulator: command not found"

```bash
# Verify PATH includes emulator
echo $PATH | grep emulator

# If not, add to ~/.zshrc:
export PATH=$PATH:$ANDROID_HOME/emulator
source ~/.zshrc
```

### Issue: "Failed to resolve the Android SDK path"

```bash
# Verify ANDROID_HOME is set
echo $ANDROID_HOME

# If empty, add to ~/.zshrc:
export ANDROID_HOME=$HOME/Library/Android/sdk
source ~/.zshrc

# Verify the directory exists
ls -la $ANDROID_HOME
```

---

## Recommended: Complete Setup

**For best development experience:**

1. ✅ Install **Android Studio** (provides GUI tools)
2. ✅ Set **ANDROID_HOME** environment variable
3. ✅ Create at least one **AVD** (emulator)
4. ✅ Update **PATH** in shell profile
5. ✅ Reload shell: `source ~/.zshrc`
6. ✅ Verify with: `adb --version` and `emulator -list-avds`

After setup, you can run:

```bash
npm start
# Press 'a' for Android emulator
# Press 'i' for iOS simulator
# Press 'w' for web
```

---

## Environment Variables Summary

Add these to `~/.zshrc` or `~/.bash_profile`:

```bash
# Android SDK Configuration
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

After adding, reload your shell:

```bash
source ~/.zshrc
```

---

## Running the App

Once setup is complete:

```bash
# Start development server
npm start

# Or run directly on Android
npx expo run:android

# Or build for production
eas build --platform android
```

---

*Last Updated: December 30, 2025*
