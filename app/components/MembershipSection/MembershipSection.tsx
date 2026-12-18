import Image from 'next/image';
import Link from 'next/link';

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

      <div className="relative grid w-full gap-12 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:px-20 lg:py-28">
        <div className="relative min-h-[560px] min-w-0 w-full overflow-hidden sm:min-h-[680px]">
          <div className="absolute left-0 top-0 h-[74%] w-[88%] -rotate-2 overflow-hidden bg-black transition-transform duration-500 ease-out hover:rotate-0 sm:h-[78%] sm:w-[78%]">
            <Image
              src="/images/alPhotos/members.jpg"
              alt="Members gathered inside The Lughole"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 88vw, 48vw"
              className="object-cover object-center opacity-90 transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>

          <div className="absolute bottom-[3%] right-[4%] aspect-[1.65] w-[68%]">
            <div className="absolute left-[2%] top-[10%] w-[68%] -rotate-[9deg] drop-shadow-[4px_8px_8px_rgba(0,0,0,0.65)]">
              <Image
                src="/images/alPhotos/membershipCard.jpg"
                alt="Lughole membership card"
                unoptimized
                width={999}
                height={620}
                className="block h-auto w-full"
                style={{ clipPath: 'inset(1.2% round 8% / 13%)' }}
              />
            </div>
            <div className="absolute left-[30%] top-[29%] w-[68%] rotate-[7deg] drop-shadow-[4px_8px_8px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/alPhotos/membershipCard.jpg"
                alt=""
                unoptimized
                width={999}
                height={620}
                className="block h-auto w-full"
                style={{ clipPath: 'inset(1.2% round 8% / 13%)' }}
              />
            </div>
          </div>
        </div>

        <div className="relative min-w-0 w-full lg:pb-10">
          <h2
            id="membership-heading"
            className="max-w-full overflow-visible break-words text-[clamp(2.6rem,7vw,7rem)] font-black uppercase leading-[0.9] tracking-[-0.06em] text-site lg:text-[clamp(3rem,5.2vw,7rem)]"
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
