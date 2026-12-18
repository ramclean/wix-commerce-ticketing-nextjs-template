'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const EventGrid = ({ eventImages }: { eventImages: string[] }) => {
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (fullScreenImage && dialog && !dialog.open) dialog.showModal();
  }, [fullScreenImage]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-14">
      <div className="bg-black py-12 text-white">
        <h1 className="text-center text-5xl uppercase">Past events</h1>
        <p className="mt-4 text-center text-light">
          Click on a flyer to see it in all its glory!
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 py-4 sm:gap-4">
        {eventImages.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setFullScreenImage(image)}
            aria-label={`View event flyer ${index + 1}`}
            className="relative aspect-[3/4] overflow-hidden bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 640px) 33vw, 320px"
              className="object-contain"
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        onClose={() => setFullScreenImage(null)}
        className="m-auto max-h-[95vh] max-w-[95vw] overflow-visible bg-transparent p-0 backdrop:bg-black/90"
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close flyer"
          className="absolute right-2 top-2 z-10 bg-black px-3 py-1 text-2xl text-white"
        >
          ×
        </button>
        {fullScreenImage && (
          // Original flyer dimensions are preserved in the enlarged view.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={fullScreenImage}
            alt="Lughole gig poster"
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        )}
      </dialog>
    </div>
  );
};

export default EventGrid;
