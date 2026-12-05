import Image from 'next/image';
import Link from 'next/link';

const membershipCards = [
  { className: 'left-0 top-2 -rotate-6', alt: 'Lughole membership card' },
  { className: 'left-[23%] top-0 rotate-3', alt: '' },
  { className: 'left-[46%] top-3 -rotate-2', alt: '' },
  { className: 'left-[69%] top-1 rotate-6', alt: '' },
];

const membershipDescription =
  "The Lughole is a private members club. To attend events and buy alcohol at the bar, you need to be a member or a member's guest. Members can sign in three guests. Membership runs annually and takes 48 hours to come into force.";

export function MembershipSection() {
  return (
    <section
      aria-labelledby="membership-heading"
      className="relative isolate overflow-hidden bg-zinc-950 text-site"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-red-500/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:px-20 lg:py-28">
        <div className="relative min-w-0 min-h-[440px] w-full overflow-hidden sm:min-h-[560px]">
          <div className="absolute left-0 top-0 h-[72%] w-[88%] -rotate-2 overflow-hidden border-2 border-site/70 bg-black transition-transform duration-500 ease-out hover:rotate-0 sm:h-[76%] sm:w-[78%]">
            <Image
              src="/images/alPhotos/members.jpg"
              alt="Members gathered inside The Lughole"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 88vw, 48vw"
              className="object-cover object-center opacity-90 transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>

          <div className="absolute bottom-0 right-0 h-36 w-[90%] sm:h-48 sm:w-[78%]">
            <div
              aria-hidden="true"
              className="absolute inset-3 rotate-3 bg-red-500 sm:inset-4"
            />
            {membershipCards.map(({ className, alt }) => (
              <Image
                key={className}
                src="/images/alPhotos/membershipCard.jpg"
                alt={alt}
                width={1000}
                height={650}
                loading="lazy"
                sizes="(max-width: 640px) 38vw, 17vw"
                className={`absolute h-auto w-[43%] border-2 border-black shadow-[5px_5px_0_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out hover:z-20 hover:rotate-0 hover:scale-110 ${className}`}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-3 left-2 z-30 -rotate-90 origin-bottom-left text-xs font-bold uppercase tracking-[0.3em] text-site/75 sm:bottom-5"
          >
            MEMBERS ONLY
          </div>
        </div>

        <div className="relative min-w-0 w-full max-w-xl lg:pb-10">
          <h2
            id="membership-heading"
            className="max-w-full break-words text-5xl font-black uppercase leading-[0.82] tracking-[-0.06em] text-site sm:text-7xl lg:whitespace-nowrap lg:text-[clamp(3.5rem,5.5vw,6.5rem)]"
          >
            Membership
          </h2>

          <p className="mt-8 max-w-full border-l-4 border-red-500 pl-5 text-lg leading-tight text-site/85 sm:mt-10 sm:text-2xl">
            {membershipDescription}
          </p>

          <Link
            href="/product-page/membership"
            className="btn-shop mt-8 inline-block rounded-none sm:mt-10"
          >
            Become a Member
          </Link>
        </div>
      </div>
    </section>
  );
}
