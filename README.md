# Winaxis Project

## Image Optimization

This project includes automatic image optimization during the build process. The optimization process:

1. Optimizes all images in the `public/assets/imgs` directory
2. Stores optimized versions in `public/assets/imgs-optimized`
3. Uses Next.js Image component for further on-the-fly optimization

### How to Use

#### Building the Project

Simply run:

```bash
npm run build
```

This will:
1. Run the image optimization script
2. Build the Next.js application

#### Using Optimized Images in Components

We've created an `OptimizedImage` component that automatically uses optimized images:

```tsx
import OptimizedImage from '@/components/elements/OptimizedImage';

// In your component:
<OptimizedImage 
  src="/assets/imgs/your-image.jpg" 
  alt="Description" 
  width={500} 
  height={300} 
/>
```

The component will:
- Automatically look for the optimized version of the image
- Fall back to the original if the optimized version is not available
- Use Next.js Image component for additional optimizations

### Technical Details

- Images are optimized using the Sharp library
- JPEG/JPG images are compressed with mozjpeg
- PNG images are compressed with high compression level
- Other formats are converted to WebP for better performance
- Next.js Image component provides additional on-the-fly optimizations

### Benefits

- Faster page loads
- Lower bandwidth usage
- Better Core Web Vitals scores
- Improved SEO ranking 
