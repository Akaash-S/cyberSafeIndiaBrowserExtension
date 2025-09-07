# CyberSafe India Browser Extension

## Installation Instructions

1. Open Chrome/Edge browser
2. Go to `chrome://extensions/` (or `edge://extensions/` for Edge)
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked"
5. Select the `dist-extension` folder from this project
6. The extension should now be installed and visible in your browser toolbar

## Features

- **URL Scanning**: Scan any URL for security threats
- **Current Page Scan**: Quickly scan the current webpage
- **Real-time Stats**: View daily scanning statistics
- **Dashboard Integration**: Quick access to the main dashboard
- **Auto-scan**: Automatically scan pages as you browse (configurable)

## Usage

1. Click the CyberSafe India extension icon in your browser toolbar
2. The popup will show:
   - Current page URL (auto-filled)
   - Scan button to analyze the URL
   - Quick action buttons
   - Daily statistics
3. Enter a URL or use the current page URL
4. Click "Scan URL" to analyze for threats
5. View results with color-coded status indicators

## Status Indicators

- 🟢 **Safe**: URL is clean and safe to visit
- 🟡 **Suspicious**: URL may have some security concerns
- 🔴 **Threat/Malicious**: URL is potentially dangerous

## Keyboard Shortcuts

- `Ctrl+Shift+S` (Windows/Linux) or `Cmd+Shift+S` (Mac): Scan current page
- `Ctrl+Shift+D` (Windows/Linux) or `Cmd+Shift+D` (Mac): Open dashboard

## Troubleshooting

If you see a white/blank screen:
1. Check the browser console for errors (F12 → Console)
2. Ensure the extension has proper permissions
3. Try reloading the extension in `chrome://extensions/`
4. Check that all files are present in the extension folder

## API Integration

The extension connects to the CyberSafe India backend API at:
`https://cybersafeindiabackend-1.onrender.com/api/scan`

Make sure you have internet connectivity for scanning functionality.
