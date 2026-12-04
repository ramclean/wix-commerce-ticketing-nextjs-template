'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Carousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<Set<number>>(() => {
    const initialIndices = new Set<number>([0]);

    if (images.length > 1) {
      initialIndices.add(1);
    }

    return initialIndices;
  });

  useEffect(() => {
    if (images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((current) => {
        const nextIndex = (current + 1) % images.length;

        setLoadedIndices((loaded) => {
          if (loaded.has(nextIndex)) return loaded;

          const nextLoaded = new Set(loaded);
          nextLoaded.add(nextIndex);
          return nextLoaded;
        });

        return nextIndex;
      });
    }, 7000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative h-full min-h-[360px] w-full overflow-hidden bg-black sm:min-h-[480px] lg:min-h-[620px]">
      {images.map((image, index) =>
        loadedIndices.has(index) ? (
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
              loading={index === 0 ? 'eager' : 'lazy'}
              quality={80}
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-center"
            />
          </div>
        ) : null
      )}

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
              onClick={() => {
                setLoadedIndices((loaded) => {
                  const nextLoaded = new Set(loaded);
                  nextLoaded.add(index);
                  return nextLoaded;
                });
                setCurrentIndex(index);
              }}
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
