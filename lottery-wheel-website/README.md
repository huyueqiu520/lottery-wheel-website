# Lottery Wheel Website

A simple and interactive lottery wheel web application built with HTML, CSS, and JavaScript.

## Features

- Interactive spinning wheel with smooth animation
- Customizable prize items
- Adjustable settings (rotation duration, rotation count, wheel size)
- Responsive design that works on different devices
- Data persistence using localStorage
- Easy to customize and extend

## Demo

![Lottery Wheel Demo](demo.gif)

## Installation

### Method 1: Direct Browser Opening
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start using the lottery wheel!

### Method 2: Using Node.js (Optional)
1. Clone or download this repository
2. Navigate to the project directory
3. Run `npm install` to install dependencies (if any)
4. Run `npm start` to start a local development server
5. Open your browser and visit `http://localhost:3000`

## Usage

1. **Main Page**: Spin the wheel to randomly select a prize
2. **Content Settings**: Add, edit, or remove prize items
3. **Property Settings**: Adjust rotation duration, rotation count, and wheel size

## File Structure

```
lottery-wheel-website/
├── index.html          # Main page with the spinning wheel
├── content.html        # Content settings page
├── settings.html       # Property settings page
├── style.css           # Styles for all pages
├── script.js           # Main wheel logic
├── content.js          # Content settings logic
├── settings.js         # Property settings logic
└── README.md           # This file
```

## Customization

You can easily customize the wheel by modifying the following:

- **Prize Items**: Edit in the "Content Settings" page or modify the `config.items` array in `script.js`
- **Colors**: Change the color scheme in `style.css`
- **Wheel Settings**: Adjust in the "Property Settings" page or modify the `config` object in `script.js`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.