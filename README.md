# Wasim Ansari Portfolio

A modern, minimal portfolio website built with React and Tailwind CSS.

## Features

✨ **Modern Design**
- Minimal background texture
- Responsive layout
- Beautiful gradient accents

🌓 **Dark Mode Support**
- Toggle between light and dark themes
- Persistent theme preference

📱 **Responsive**
- Mobile-friendly navigation
- Optimized for all screen sizes

🎨 **Components**
- Navigation bar with mobile menu
- Hero section with profile info
- Image placeholder (ready for AI-generated images)
- Social media links

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

### Build

To create a production build:
```bash
npm run build
```

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx      # Navigation bar with dark mode toggle
│   │   └── HeroSection.jsx     # Main landing page content
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles with Tailwind
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
└── package.json                # Dependencies
```

## Customization

### Change Your Details

Edit `src/components/HeroSection.jsx` to update:
- Name and designation
- Summary text
- Social media links

### Add Your Image

Replace the image placeholder in `HeroSection.jsx`:
```jsx
<img 
  src="your-image-path.jpg" 
  alt="Your Name"
  className="w-80 h-96 rounded-2xl object-cover"
/>
```

### Update Colors

Modify the gradient colors in Tailwind utilities by editing `tailwind.config.js` or inline classes.

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS transformations

## License

This project is open source and available under the MIT License.

## Connect

- GitHub: [meWasim](https://github.com/meWasim)
- LinkedIn: [alfwasim](https://linkedin.com/in/alfwasim)
- Email: alfwasim@gmail.com
