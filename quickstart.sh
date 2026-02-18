#!/bin/bash

# Quick Start Script for VOICEFIX 360

echo "════════════════════════════════════════════════════"
echo "     🎤 VOICEFIX 360 - Enterprise Voice Support"
echo "════════════════════════════════════════════════════"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✅ Node.js $(node --version) detected"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Start development server
echo "🚀 Starting development server..."
echo ""
echo "The app will open at: http://localhost:5173"
echo ""
echo "════════════════════════════════════════════════════"
echo "Tips:"
echo "- Allow microphone access when prompted"
echo "- Speak clearly for better detection"
echo "- Supported languages: Japanese, Odia, Hindi, English, Chinese, Spanish"
echo "- Press 'h + enter' in terminal for dev server help"
echo "════════════════════════════════════════════════════"
echo ""

npm run dev
