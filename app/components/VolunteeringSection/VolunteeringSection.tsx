import Image from 'next/image';
import Link from 'next/link';

const roles = [
  {
    title: 'Door',
    description:
      'Scan members in, issue membership cards, check advance tickets and take door payments. You may work alone or in a pair. The usual shift is 19:00 to 21:30, with earlier times for matinees and early gigs.',
  },
  {
    title: 'Bar',
    description:
      'Work with a team of 2 to 4, pouring drinks, restocking fridges, handling payments and changing barrels. The first shift opens the bar and the second closes it.',
  },
  {
    title: 'Cleaning',
    description:
      'Help the promoter clean the venue, usually the day after an event. Tasks include floors, toilets, litter picking and the bar. Allow around two hours, with flexible timing.',
  },
];

export function VolunteeringSection() {
  return (
    <section
      aria-labelledby="volunteering-heading"
      className="relative isolate overflow-hidden bg-red-500 text-zinc-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-black/20 blur-3xl"
      />
      <div className="relative grid w-full gap-10 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 lg:px-20 lg:py-28">
        <div className="min-w-0">
          <h2
            id="volunteering-heading"
            className="overflow-visible break-words text-[clamp(2.4rem,7vw,7rem)] font-black uppercase leading-[0.9] tracking-[-0.06em] lg:text-[clamp(2.7rem,5vw,7rem)]"
          >
            Volunteering
          </h2>
          <p className="mt-8 border-l-4 border-zinc-950 pl-5 text-lg leading-tight sm:text-2xl">
            The Lughole is fully volunteer-led. Everyone from the directors to
            the door staff are members and volunteers. We need more hands to
            help run events. Never pulled a pint before? We offer training and
            shadowing for every role.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block border-2 border-zinc-950 bg-zinc-950 px-5 py-2 text-lg font-bold text-site hover:bg-transparent hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Get in touch
          </Link>
          <details className="group mt-10 border-y-2 border-zinc-950">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold focus-visible:outline focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
              Volunteering info
              <span
                aria-hidden="true"
                className="text-2xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <div className="space-y-5 pb-6 text-base leading-relaxed sm:text-lg">
              {roles.map((role) => (
                <div key={role.title}>
                  <h3 className="overflow-visible text-lg font-bold">
                    {role.title}
                  </h3>
                  <p>{role.description}</p>
                </div>
              ))}
              <div>
                <h3 className="overflow-visible text-lg font-bold">
                  Bar shifts
                </h3>
                <p>
                  Usually 19:00 to 22:00 and 22:00 to 01:00. Times vary for
                  matinees and early gigs.
                </p>
              </div>
            </div>
          </details>
        </div>
        <div className="relative min-h-[300px] w-full overflow-hidden border-2 border-zinc-950 sm:min-h-[420px] lg:min-h-[560px]">
          <Image
            src="/images/alPhotos/oldbar.jpg"
            alt="The old bar at The Lughole"
            fill
            sizes="(max-width: 1024px) 90vw, 48vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
