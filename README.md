# AcheAura 🌪️

AcheAura is a beautiful, mobile-first web application designed to help you track your daily pain levels and correlate them with local barometric pressure readings. If you've ever wondered whether the weather affects how you feel, AcheAura makes it easy to find out by combining personal pain logs with real-time atmospheric data.

## Features ✨

- **Pain Tracking**: Quickly log your daily pain level on a scale from 1 to 10.
- **Weather Integration**: Automatically fetches local barometric pressure readings based on your geolocation.
- **Data Correlation**: View historical charts to analyze the relationship between your pain levels and atmospheric pressure over time.
- **Responsive Design**: A premium, dynamic user interface with modern glassmorphism aesthetics, designed to look stunning on both mobile and desktop.

## Tech Stack 🛠️

- **Framework**: React with TypeScript and Vite
- **Icons**: Lucide React
- **Styling**: Modern Vanilla CSS with CSS Variables and Animations
- **Charting**: Recharts (for data visualization)

## Getting Started 🚀

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Install the dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173` to see the app in action.

## Usage 📱

1. **Allow Location Access**: When prompted, allow the app to access your location so it can fetch the current weather and barometric pressure for your area.
2. **Log Your Pain**: Select your current pain level and tap the "Log Pain" button.
3. **View History**: Check the history chart to see your past logs, comparing your pain levels to the barometric pressure at the time of logging.
