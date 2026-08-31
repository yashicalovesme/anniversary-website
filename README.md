# 💗 Saksham & Yashica - 1 Month Anniversary Website

A beautiful, interactive digital anniversary gift celebrating one month together. Built with pure HTML5, CSS3, and Vanilla JavaScript.

## 🎉 Features

### Opening Experience
- **Elegant Anniversary Greeting** - Progressive text animation revealing "Happy 1 Month Anniversary"
- **Blooming Hydrangeas** - Staggered flower bloom animation with natural petal unfurling
- **Smooth Transition** - Graceful entrance to the main experience with particle burst effects

### Main Website Sections

#### 🌸 Our First Month
Interactive timeline showing key milestones in your relationship:
- The Beginning
- The First Few Days
- The Random Moments
- The Little Things
- One Month Together

#### 📸 Little Pieces of Us
Scrapbook-style photo gallery featuring:
- Polaroid-style photo frames with shadows and rotation
- Interactive hover effects with scale and glow
- Customizable captions for each memory
- Responsive grid layout for all devices

#### 🎮 Little Games
Three engaging mini-games:
1. **Catch the Hearts** - Tap/click falling hearts against the clock
2. **Memory Match** - Flip cards to find matching pairs
3. **Hidden Heart Garden** - Explore and find a hidden heart among flowers

#### 💌 One Last Thing
Beautiful envelope animation:
- Click to open and reveal a personalized love letter
- Styled as a handwritten note
- Customizable message with signature

#### ✨ Final Reveal
The emotional climax featuring:
- **Particle Heart Animation** - Thousands of glowing particles form a heart
- Uses mathematical heart equation for perfect shape
- Gentle pulsing heartbeat effect
- Interactive click response with particle bursts
- Stunning final message with poetic text

### Special Features
- 🎵 Optional background music with toggle button
- 🌸 Floating petals throughout the experience
- 🔐 Secret hydrangea Easter egg (5 clicks)
- 💝 Hidden messages and surprises
- 📱 Fully responsive design (mobile, tablet, desktop)
- ♿ Accessibility support with reduced motion preferences
- 🎯 Optimized particle performance based on device

## 🚀 Getting Started

### Installation

1. Clone or download this repository:
```bash
git clone https://github.com/yashicalovesme/anniversary-website.git
cd anniversary-website
```

2. Open `index.html` in your web browser - no server required!

### File Structure

```
anniversary-website/
├── index.html           # Main HTML structure
├── css/
│   └── style.css        # All styling and animations
├── js/
│   ├── main.js          # Main application logic
│   ├── particles.js     # Particle system & flower animations
│   └── games.js         # Mini-games implementation
├── assets/
│   ├── photos/
│   │   └── placeholder.png
│   ├── music/
│   │   └── anniversary.mp3 (optional)
│   └── icons/
└── README.md            # This file
```

## ⚙️ Configuration

Edit the `anniversaryConfig` object in `js/main.js` to customize:

```javascript
const anniversaryConfig = {
    person1: "Saksham",           // First person's name
    person2: "Yashica",           // Second person's name
    anniversaryDate: "2026-09-01T00:20:00",  // Anniversary date/time
    photos: [
        {
            src: "assets/photos/photo1.png",
            caption: "That moment ♡"
        },
        // Add more photos...
    ],
    colors: {
        primary: "#ff77b7",
        secondary: "#ffb6d9",
        background: "#030105"
    }
};
```

### Adding Photos

1. Place your photos in the `assets/photos/` directory
2. Update the `photos` array in the config with correct file names and captions
3. Photos will automatically resize and be displayed as scrapbook stickers

### Adding Music

1. Place your MP3 file at `assets/music/anniversary.mp3`
2. The music button will appear automatically
3. If the file is missing, the button gracefully disables

### Customizing Messages

Edit these sections in `index.html`:

- **Timeline milestones** - Update text in the timeline section
- **Photo captions** - Modify captions in the scrapbook section
- **Love letter** - Edit the `.letter-paper` content
- **Final message** - Update `.final-text` content

## 🎨 Design System

### Color Palette
```css
--primary-pink: #ff4f9a
--secondary-pink: #ff77b7
--light-pink: #ff9ecf
--pale-pink: #ffb6d9
--soft-pink: #ffd6e8
--very-light-pink: #fff0f7
--white: #ffffff
--dark-bg: #030105
--dark-pink: #220914
```

### Key Animations
- **fade-up** - Text revealing with upward movement
- **gentle-pulse** - Subtle scaling animation
- **float-down** - Falling petals effect
- **heart-glow** - Glowing heart discovery animation
- **float-away** - Flower petals leaving screen

## 🎮 Game Details

### Catch the Hearts
- **Duration**: 30 seconds
- **Goal**: Catch 10 hearts
- **Mechanics**: Click/tap hearts before they disappear
- **Feedback**: Particle burst on successful catch

### Memory Match
- **Cards**: 8 pairs (16 total)
- **Goal**: Find all matching pairs
- **Tracking**: Displays moves and matched pairs
- **Symbols**: Hearts, flowers, stars, letters

### Hidden Heart Garden
- **Mechanic**: Explore interactive garden
- **Goal**: Find the hidden heart among flowers
- **Interaction**: Click flowers and discover the hidden surprise
- **Reward**: Celebratory particle burst and message

## 📱 Responsive Design

The website is optimized for:
- **Mobile** (375px - 480px): Single column, touch-optimized buttons
- **Tablet** (768px - 1024px): 2-column grids, balanced layout
- **Desktop** (1440px+): Full multi-column experience

### Performance Optimization

Particle counts automatically adjust:
- Desktop: 2,500-3,000 particles
- Tablet: 1,200-2,000 particles
- Mobile: 800-1,500 particles

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for all buttons
- Respects `prefers-reduced-motion` preference
- Sufficient color contrast ratios
- Alt text for images

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Animations, gradients, flexbox, grid
- **Vanilla JavaScript** - No frameworks required
- **Canvas API** - Particle system rendering
- **SVG** - Flower illustrations

### Performance Features
- RequestAnimationFrame for smooth animations
- Canvas for particle rendering (not DOM elements)
- CSS transforms for hardware acceleration
- Lazy loading of final particle heart
- Intersection Observer for section visibility
- Optimized event listeners with delegation

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🌟 Easter Eggs

1. **Secret Hydrangea** - Click the small hydrangea 5 times (bottom right)
2. **Heart Logo** - Click the heart in navigation multiple times
3. **Particle Interactions** - Click the particle heart for burst effects
4. **Timeline Animations** - Hover over timeline items for special effects

## 💝 Customization Tips

### Change the color scheme:
- Update CSS variables in `style.css`
- All component colors automatically update

### Modify particle colors:
- Edit `getParticleColor()` in `particles.js`
- Change the color array to your preferences

### Adjust animation timing:
- CSS animations: Update `animation-delay` values
- JavaScript animations: Modify duration values in class constructors

### Add more flowers:
- In `createHydrangeas()`, increase `flowerCount`
- Adjust positioning and timing as needed

## 🎬 Video Reference

The particle heart animation is inspired by professional particle systems. The mathematical heart shape is generated using the classic parametric equations:
- x = 16 * sin(t)³
- y = 13cos(t) - 5cos(2t) - 2cos(3t) - cos(4t)

## ⚡ Troubleshooting

### Music not playing?
- Check that `anniversary.mp3` exists in `assets/music/`
- Browser autoplay policies may require user interaction
- The site works fine without music

### Photos not showing?
- Verify file paths in `anniversaryConfig`
- Check that image files exist in `assets/photos/`
- Browser console will show 404 errors for missing files
- Placeholder images display if files are missing

### Animations not smooth?
- Check browser performance
- Reduce particle count in `getParticleCount()`
- Disable background animations on very old devices

### Mobile layout issues?
- Ensure viewport meta tag is present
- Test on real devices, not just browser emulation
- Try landscape and portrait orientations

## 📄 License

This project is created as a personal gift. Feel free to modify it for your own use.

## 🎁 Making It Special

### Before sharing:
1. Replace all placeholder images with your photos
2. Update names and date in configuration
3. Customize all messages and captions
4. Add your music if desired
5. Test on all devices
6. Share the link or open locally

### Pro Tips:
- Take screenshots of flowers and memories from your relationship
- Create a photo collage for scrapbook section
- Write a heartfelt letter for the envelope
- Choose meaningful music that represents your relationship
- Test the experience on the person's device before showing

---

**Made with 💗 by Saksham for Yashica**

Happy 1 Month Anniversary!

✨ One month down, and so many more memories to make. ✨
