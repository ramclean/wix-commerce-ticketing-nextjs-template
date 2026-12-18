import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="bg-site text-zinc-950">
      <header className="grid bg-zinc-950 text-site lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="relative isolate flex min-h-[300px] flex-col justify-center overflow-hidden px-6 py-12 sm:px-12 sm:py-16 lg:min-h-[520px] lg:px-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-red-500/25 blur-3xl"
          />
          <div className="relative">
            <h1 className="overflow-visible text-[clamp(3rem,7vw,7.5rem)] font-black uppercase leading-[0.86] tracking-[-0.06em]">
              About the Lughole
            </h1>
            <p className="mt-6 font-default text-2xl font-bold uppercase tracking-tight text-red-500 sm:text-4xl">
              DIY OR DIE
            </p>
          </div>
        </div>
        <div className="relative min-h-[280px] sm:min-h-[420px]">
          <Image
            src="/images/alPhotos/lugs2.webp"
            alt="People outside The Lughole against a graffiti-covered brick wall"
            fill
            unoptimized
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-center"
          />
        </div>
      </header>

      <section
        aria-labelledby="story-heading"
        className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16 lg:px-20 lg:py-28"
      >
        <h2
          id="story-heading"
          className="overflow-visible text-[clamp(2.6rem,5vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]"
        >
          The story
        </h2>
        <div className="min-w-0 space-y-9">
          <div className="border-t-2 border-zinc-950 pt-5">
            <h3 className="overflow-visible font-default text-2xl font-bold uppercase tracking-tight sm:text-3xl">
              The start in 2013
            </h3>
            <div className="mt-4 space-y-4 text-lg leading-relaxed sm:text-xl">
              <p>
                The Lughole started as a collective project between DIY and punk
                artists, bands and promoters in Sheffield. Affordable venues,
                practice space and equipment were hard to find, affecting ticket
                prices, audience diversity and artist fees.
              </p>
              <p>
                We created a volunteer-led, 100-capacity performance space and
                two practice rooms in an old industrial unit in the city centre.
                Entry fees covered basic costs, with most of the door takings
                going to artists. The practice rooms and house backline made it
                easier and cheaper for bands to play.
              </p>
              <p>
                We put on over 200 gigs featuring over 120 bands, helped
                promoters grow their audiences and built a collective to support
                new promoters, artists and engineers.
              </p>
            </div>
          </div>
          <div className="border-t-2 border-zinc-950 pt-5">
            <h3 className="overflow-visible font-default text-2xl font-bold uppercase tracking-tight sm:text-3xl">
              A new home
            </h3>
            <p className="mt-4 text-lg leading-relaxed sm:text-xl">
              Capacity restrictions in 2018 made gigs unfeasible. In 2019,
              Lughole became a community benefit society and found a new home in
              Kelham Island. After extensive renovations and COVID delays, the
              venue opened in July 2022.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="safer-heading"
        className="grid bg-red-500 lg:grid-cols-2"
      >
        <div className="relative min-h-[280px] sm:min-h-[420px] lg:min-h-[480px]">
          <Image
            src="/images/alPhotos/safer-space.jpg"
            alt="The stage and lighting rig inside The Lughole"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div className="relative isolate flex flex-col justify-center overflow-hidden px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-black/15 blur-3xl"
          />
          <div className="relative">
            <h2
              id="safer-heading"
              className="overflow-visible text-[clamp(2.6rem,5vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]"
            >
              A safer space
            </h2>
            <p className="mt-6 border-l-4 border-zinc-950 pl-5 text-lg leading-relaxed sm:text-2xl">
              We are working towards an inclusive space that makes art and music
              accessible to marginalised communities. We do not tolerate
              violent, aggressive, discriminatory, oppressive or harassing
              behaviour from members, guests or performers.
            </p>
            <Link
              href="/accessibility"
              className="mt-6 inline-block border-2 border-zinc-950 px-5 py-2 text-lg font-bold hover:bg-zinc-950 hover:text-site focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Accessibility information
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="volunteer-heading"
        className="grid bg-zinc-950 text-site lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        <div className="relative isolate flex flex-col justify-center overflow-hidden px-6 py-14 sm:px-12 sm:py-20 lg:min-h-[480px] lg:px-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-red-500/25 blur-3xl"
          />
          <div className="relative">
            <h2
              id="volunteer-heading"
              className="overflow-visible text-[clamp(3rem,6.5vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.06em]"
            >
              Get involved
            </h2>
            <p className="mt-7 max-w-xl border-l-4 border-red-500 pl-5 text-lg leading-relaxed sm:text-2xl">
              The Lughole runs on volunteers. If you&apos;d like to help keep
              the venue going, we&apos;d love to hear from you.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-block bg-red-600 px-6 py-3 text-lg font-bold text-white hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-site"
            >
              Enquire about volunteering
            </Link>
            <p className="mt-5 text-base text-site/85">
              Or email{' '}
              <a
                href="mailto:lughholesheffield@gmail.com"
                className="break-all underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                lughholesheffield@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className="relative min-h-[260px] sm:min-h-[400px]">
          <Image
            src="/images/alPhotos/get-involved.jpg"
            alt="A crowd gathered for an outdoor live music performance"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-center"
          />
        </div>
      </section>
    </div>
  );
}
