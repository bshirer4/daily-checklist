# Daily Health Checklist PWA

A personal daily checklist Progressive Web App for tracking health and wellness goals.

## Features

- ✅ Daily task checklist with satisfying completion animations
- 📊 Progress tracking (e.g., "3 of 11 complete")
- ✏️ Editable task list - add, edit, or remove tasks
- 💾 localStorage persistence - keeps your progress even when closing the browser
- 🔄 Automatic midnight reset
- 📱 Installable as a PWA on mobile devices
- 🎨 Clean, mobile-friendly design

## Setup Instructions

1. **Generate Icons** (First Time Only):
   - Open `create-icons.html` in your browser
   - Right-click on each canvas and select "Save image as..."
   - Save as `icon-192.png` and `icon-512.png` in the same folder

2. **Run the App**:
   - You need to serve the files via a local web server (required for PWA features)

   **Option A - Using Python:**
   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Option B - Using Node.js:**
   ```bash
   npx http-server -p 8000
   ```

   **Option C - Using PHP:**
   ```bash
   php -S localhost:8000
   ```

3. **Access the App**:
   - Open your browser and go to `http://localhost:8000`

4. **Install as PWA** (Optional):
   - **On Mobile (Android)**: Open in Chrome, tap the menu (⋮), select "Add to Home Screen"
   - **On Mobile (iOS)**: Open in Safari, tap Share button, select "Add to Home Screen"
   - **On Desktop (Chrome)**: Click the install icon in the address bar

## Usage

### Checking Off Tasks
- Simply tap/click any task to mark it complete
- Tap again to uncheck it
- Enjoy the satisfying animation when completing tasks!

### Editing Tasks
1. Click the "Edit Tasks" button
2. Add, modify, or delete tasks (one per line)
3. Click "Save" to apply changes

### Resetting Progress
- The checklist automatically resets at midnight each day
- You can manually reset by clicking "Reset Day" button

## Default Tasks

The app comes with these default health tasks:
- Drink only water for first 60-90 minutes
- Drink "Ryse"
- Limit Coffee intake to 2 cups
- Take AM vitamins w/ 5G Creatine
- Drink Whey Protein
- Drink Ensure Protein
- Workout
- Walk the dog
- Avoid alcohol
- Avoid added sugars
- Take PM vitamins w/ 5G Creatine

## Data Storage

All data is stored locally in your browser's localStorage:
- Your custom task list
- Completion status
- Last reset timestamp

No data is sent to any server - everything stays on your device.

## Troubleshooting

**PWA won't install:**
- Make sure you're accessing via a web server (not file://)
- HTTPS is required in production (http://localhost works for testing)

**Tasks don't save:**
- Check if localStorage is enabled in your browser
- Check browser console for errors

**Doesn't reset at midnight:**
- The app checks for reset every minute when the page is open
- Reloading the page will trigger a reset check

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari (iOS 11.3+)

## License

Free to use and modify for personal use.
