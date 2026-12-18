import Image from 'next/image';
import { ProductSidebar } from './ProductSidebar/ProductSidebar';
import { ImageGalleryClient } from '@app/components/ImageGallery/ImageGallery.client';
import testIds from '@app/utils/test-ids';
import { products } from '@wix/stores';

export function ProductView({ product }: { product: products.Product }) {
  if (!product) {
    return (
      <div className="mx-auto max-w-4xl p-9 text-center text-3xl">
        Product Not Found
      </div>
    );
  }

  if (product.slug?.toLowerCase() === 'membership') {
    return (
      <div
        className="bg-site text-zinc-950"
        data-testid={testIds.PRODUCT_DETAILS.CONTAINER}
      >
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="min-w-0 bg-zinc-950">
            <div className="relative isolate min-h-[360px] overflow-hidden bg-zinc-950 sm:min-h-[500px] lg:h-full lg:min-h-[640px]">
              <div
                aria-hidden="true"
                className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-red-500/25 blur-3xl"
              />
              <div className="absolute left-[8%] top-[8%] h-[74%] w-[75%] -rotate-2 overflow-hidden sm:left-[10%] sm:w-[72%]">
                <Image
                  src="/images/alPhotos/members.jpg"
                  alt="Members gathered inside The Lughole"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-[5%] right-[6%] w-[58%] rotate-[7deg] drop-shadow-[5px_10px_12px_rgba(0,0,0,0.8)]">
                <Image
                  src="/images/alPhotos/membershipCard.jpg"
                  alt="The Lughole membership card"
                  width={999}
                  height={620}
                  unoptimized
                  className="block h-auto w-full"
                  style={{ clipPath: 'inset(1.2% round 8% / 13%)' }}
                />
              </div>
            </div>
          </div>
          <div className="flex min-w-0 items-center px-6 py-10 sm:px-12 sm:py-16 lg:px-[clamp(2rem,5vw,6rem)]">
            <div className="w-full max-w-2xl">
              <ProductSidebar key={product._id} product={product} membership />
            </div>
          </div>
        </div>
        <section
          aria-labelledby="membership-details"
          className="border-t-4 border-red-500 px-6 py-14 sm:px-12 sm:py-20 lg:px-20"
        >
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
            <h2
              id="membership-details"
              className="overflow-visible text-[clamp(1.9rem,7.5vw,4rem)] font-black uppercase leading-[0.9] tracking-[-0.06em] lg:text-[clamp(2rem,3.4vw,4rem)]"
            >
              Membership details
            </h2>
            <div className="min-w-0">
              <div
                className="product-rich-text text-lg leading-relaxed sm:text-xl"
                dangerouslySetInnerHTML={{ __html: product.description ?? '' }}
              />
              {(product.additionalInfoSections ?? []).map((info) => (
                <details
                  key={info.title}
                  className="group border-b border-zinc-950/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold focus-visible:outline focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                    {info.title}
                    <span
                      aria-hidden="true"
                      className="text-2xl group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div
                    className="product-rich-text pb-4 text-base leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: info.description ?? '' }}
                  />
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-8 px-6 lg:mt-12 lg:px-14">
      <div
        className="mx-auto max-w-7xl"
        data-testid={testIds.PRODUCT_DETAILS.CONTAINER}
      >
        <div className="flex flex-col gap-8 sm:flex-row">
          <div className="flex min-w-0 flex-col basis-1/3">
            <ImageGalleryClient items={product.media?.items ?? []} />
          </div>
          <div className="flex h-full w-full flex-col basis-1/2 text-left">
            <ProductSidebar key={product._id} product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
