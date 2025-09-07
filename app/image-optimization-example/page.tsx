'use client';

import OptimizedImage from '@/components/elements/OptimizedImage';
import Link from 'next/link';

export default function ImageOptimizationExample() {
  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Image Optimization Example</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Regular Image vs Optimized Image</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl mb-2">Regular Image</h3>
            <img 
              src="/assets/imgs/hero-1/hero-1.png" 
              alt="Hero Image (Regular)" 
              style={{ width: '100%', height: 'auto' }}
            />
            <p className="mt-2 text-gray-600">
              Regular img tag without optimization
            </p>
          </div>
          <div>
            <h3 className="text-xl mb-2">Optimized Image</h3>
            <OptimizedImage 
              src="/assets/imgs/hero-1/hero-1.png" 
              alt="Hero Image (Optimized)" 
              width={500}
              height={300}
              style={{ width: '100%', height: 'auto' }}
            />
            <p className="mt-2 text-gray-600">
              Using OptimizedImage component with Next.js Image
            </p>
          </div>
        </div>
      </div>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Different Image Sizes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((num) => (
            <div key={num}>
              <OptimizedImage 
                src={`/assets/imgs/blog-1/img-${num}.png`} 
                alt={`Blog Image ${num}`} 
                width={350}
                height={200}
                className="rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Fill Mode Example</h2>
        <div style={{ position: 'relative', width: '100%', height: '300px' }}>
          <OptimizedImage 
            src="/assets/imgs/hero-3/hero-3.png" 
            alt="Hero Image with Fill" 
            fill={true}
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
      
      <div className="mt-8">
        <Link href="/" className="text-blue-500 hover:underline">
          Back to Home
        </Link>
      </div>
    </div>
  );
} 