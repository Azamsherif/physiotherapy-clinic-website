# Assets Directory

This folder should contain your clinic's images and resources.

## Recommended Structure:

```
assets/
├── favicon.png                 # Website icon (32x32 or 64x64 px)
├── logo.png                    # Clinic logo
│
├── images/
│   ├── hero/
│   │   └── hero-bg.jpg        # Hero section background
│   │
│   ├── services/
│   │   ├── back-pain.jpg
│   │   ├── sports-injury.jpg
│   │   ├── disc-treatment.jpg
│   │   └── ...
│   │
│   ├── team/
│   │   ├── doctor-1.jpg
│   │   ├── doctor-2.jpg
│   │   └── ...
│   │
│   └── gallery/
│       ├── clinic-1.jpg
│       ├── clinic-2.jpg
│       └── ...
│
└── documents/
    ├── certificates/
    └── brochures/
```

## Image Specifications:

### Hero Images
- Format: JPG or WebP
- Size: 1920x1080px (Full HD)
- Max file size: 500KB (optimized)

### Service Images
- Format: JPG or WebP
- Size: 800x600px
- Max file size: 200KB

### Team Photos
- Format: JPG or WebP
- Size: 600x800px (portrait)
- Max file size: 150KB

### Gallery Images
- Format: JPG or WebP
- Size: 800x800px (square)
- Max file size: 200KB

### Favicon
- Format: PNG or ICO
- Size: 64x64px or 32x32px
- Transparent background

## Image Optimization Tips:

1. Use tools like TinyPNG or ImageOptim
2. Convert to WebP format for better compression
3. Use appropriate dimensions (don't upload 5000px images)
4. Compress without losing too much quality
5. Use lazy loading for images below the fold

## Current Setup:

The website currently uses placeholder images from Unsplash. Replace these with your actual clinic photos:

- Hero section: `index.html` line ~50
- Services: `services.html` throughout
- Team photos: `about.html` in team section
- Gallery: `index.html` gallery section
- Blog thumbnails: `blog.html`

## To Replace Images:

1. Add your images to this assets folder
2. Update the `src` attributes in HTML files
3. Example: 
   ```html
   <!-- Change from: -->
   <img src="https://images.unsplash.com/..." alt="...">
   
   <!-- To: -->
   <img src="assets/images/gallery/clinic-1.jpg" alt="...">
   ```

## Free Stock Photo Resources (if needed):

- Unsplash: https://unsplash.com/
- Pexels: https://www.pexels.com/
- Pixabay: https://pixabay.com/

Search for: "physiotherapy", "medical clinic", "physical therapy", "rehabilitation", "medical team"
