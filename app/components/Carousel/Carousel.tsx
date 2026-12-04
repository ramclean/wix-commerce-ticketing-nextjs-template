'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Carousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((current) => (current + 1) % images.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative h-full min-h-[360px] w-full overflow-hidden bg-black sm:min-h-[480px] lg:min-h-[620px]">
      {images.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={index !== currentIndex}
        >
          <Image
            src={image}
            alt="The Lughole community space"
            fill
            priority={index === 0}
            sizes="(max-width: 1023px) 100vw, 58vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

      <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-white sm:inset-x-10 sm:bottom-10">
        <p className="text-sm font-bold uppercase tracking-[0.2em]">
          Sheffield, UK
        </p>

        <div className="flex gap-2" aria-label="Hero image navigation">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Show hero image ${index + 1}`}
              aria-current={index === currentIndex}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 transition-all duration-300 ${
                index === currentIndex ? 'w-8 bg-red-500' : 'w-3 bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
