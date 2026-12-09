# Congratulations Website for Engineer Mudashi Shaban

A vibrant, joyful celebration website built with Material 3 Expressive Design principles, featuring beautiful animations and an interactive photo carousel.

## Features

- **Congratulations Page**: Dynamic flowery blossoming animations, particle effects, and an animated congratulatory message
- **Photos Page**: Interactive carousel showcasing celebratory images with smooth transitions
- **Material 3 Expressive Design**: Vibrant color palette with orange, rose, and amber gradients
- **Responsive**: Works beautifully on all screen sizes

## Getting Started

### Running the Website

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173`

### Using the Launcher Scripts

Two launcher options are provided to create a celebratory entrance to the website:

#### Option 1: HTML Launcher (Recommended - Works in any browser)

Simply open `launcher.html` in your web browser:
- Double-click the file, or
- Drag it into your browser, or
- Right-click and select "Open with" → your browser

The launcher will:
1. Display a typing animation with a celebration emoji (🎉)
2. Play a delightful sound effect
3. Automatically open the congratulations website in a new tab

#### Option 2: Node.js Launcher (Terminal-based)

Run from the command line:
```bash
node launcher.js
```

This will:
1. Show a typing animation of the 🎉 emoji in the terminal
2. Play system beep sounds
3. Open your default browser to the celebration page

**Note**: Make sure the development server is running (`npm run dev`) before using either launcher!

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx          # Page navigation bar
│   ├── FlowerAnimation.tsx     # Blossoming flower effects
│   ├── ParticleSystem.tsx      # Floating particle animations
│   └── ImageCarousel.tsx       # Photo carousel component
├── pages/
│   ├── CongratulationsPage.tsx # Main congratulations page
│   └── PhotosPage.tsx          # Photo gallery page
├── App.tsx                     # Main application component
└── main.tsx                    # Application entry point

launcher.html                   # Browser-based launcher
launcher.js                     # Node.js launcher script
```

## Design Highlights

- **Color Palette**: Warm, celebratory colors (orange, rose, amber) that evoke joy and energy
- **Animations**: Smooth, expressive animations including blossoming flowers, floating particles, and bouncing text
- **Typography**: Bold, impactful headings with gradient effects
- **Material 3 Expressive**: Large, rounded components with vibrant gradients and generous spacing

## Technologies

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

---

**Celebrating Engineer Mudashi Shaban** - A website dedicated to honoring excellence, innovation, and dedication! 🎉
