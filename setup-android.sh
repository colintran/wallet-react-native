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
