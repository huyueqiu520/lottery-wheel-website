# How to Use the Lottery Wheel Website

## Getting Started

### Method 1: Direct Browser Opening
1. Simply open `index.html` in any modern web browser to start using the lottery wheel.

### Method 2: Using Node.js
1. Make sure you have Node.js installed on your system
2. Open a terminal/command prompt in the project directory
3. Run `npm install` (if there are any dependencies to install)
4. Run `npm start` to start a local development server
5. Visit `http://localhost:3000` in your browser

## Main Features

### 1. Spinning Wheel
- Click the "开始抽奖" (Start Lottery) button to spin the wheel
- The wheel will spin and randomly stop on one of the prizes
- The result will be displayed below the wheel

### 2. Content Settings
- Navigate to the "内容设置" (Content Settings) page
- Add, edit, or remove prize items as needed
- Click "保存内容" (Save Content) to save your changes
- The changes will be applied to the main wheel

### 3. Property Settings
- Navigate to the "属性设置" (Property Settings) page
- Adjust the following parameters:
  - Rotation duration: How long the wheel spins (1-20 seconds)
  - Rotation count: How many full rotations the wheel makes (1-20)
  - Wheel size: The diameter of the wheel in pixels (200-800)
- Click "保存设置" (Save Settings) to apply your changes

## Data Storage

All settings and content are saved in your browser's localStorage, so your configuration will persist between sessions.

## Customization

You can customize the appearance by modifying the `style.css` file:
- Change colors, fonts, and layout
- Adjust sizes and spacing
- Modify animations and transitions

## Browser Compatibility

This website works with all modern browsers that support HTML5 Canvas and localStorage:
- Chrome 50+
- Firefox 50+
- Safari 10+
- Edge 15+

## Troubleshooting

If you encounter any issues:
1. Make sure JavaScript is enabled in your browser
2. Clear your browser cache and reload the page
3. Check that your browser is up to date

For any other problems, please check the browser console for error messages.