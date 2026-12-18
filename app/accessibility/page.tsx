import Link from 'next/link';

export default function AccessibilityPage() {
  return (
    <div className="bg-site text-zinc-950">
      <header className="relative isolate overflow-hidden bg-zinc-950 px-6 py-14 text-site sm:px-12 sm:py-20 lg:px-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-red-500/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl">
          <h1 className="overflow-visible text-[clamp(2rem,8vw,7.5rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]">
            Accessibility
          </h1>
          <p className="mt-7 max-w-2xl border-l-4 border-red-500 pl-5 text-lg leading-relaxed sm:text-2xl">
            Plan your visit to The Lughole. Find information about venue access,
            toilets and support tickets below.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-12 sm:py-20">
        <div className="min-w-0">
          <section
            id="venue-access"
            aria-labelledby="venue-heading"
            className="scroll-mt-6 border-t-2 border-zinc-950 pb-9 pt-6"
          >
            <h2
              id="venue-heading"
              className="overflow-visible text-3xl font-black uppercase leading-tight tracking-[-0.04em] sm:text-5xl"
            >
              Getting in
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed sm:text-xl">
              <p>
                The Lughole is a level access venue. Ramps lead up to the venue,
                and a removable ramp provides stage access for wheelchair users
                performing here.
              </p>
              <p>
                We are working with Attitude is Everything to make the venue
                more accessible.
              </p>
            </div>
          </section>

          <section
            id="toilets"
            aria-labelledby="toilets-heading"
            className="scroll-mt-6 border-t-2 border-zinc-950 pb-9 pt-6"
          >
            <h2
              id="toilets-heading"
              className="overflow-visible text-3xl font-black uppercase leading-tight tracking-[-0.04em] sm:text-5xl"
            >
              Toilets
            </h2>
            <p className="mt-5 text-lg leading-relaxed sm:text-xl">
              The accessible toilet meets Approved Document M building
              regulations. We cannot currently meet Changing Places guidance
              because we lack the space and cannot install a hoist.
            </p>
          </section>

          <section
            id="support-tickets"
            aria-labelledby="support-heading"
            className="scroll-mt-6 border-t-2 border-zinc-950 pb-4 pt-6"
          >
            <h2
              id="support-heading"
              className="overflow-visible text-3xl font-black uppercase leading-tight tracking-[-0.04em] sm:text-5xl"
            >
              Support tickets
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed sm:text-xl">
              <p>
                Free tickets are available for carers, support workers, peer
                support and personal assistants who are actively supporting
                someone at an event.
              </p>
              <p>
                In most cases, you can get a support ticket on the door. If you
                think an event may sell out, please contact us to reserve one.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-zinc-950 px-6 py-3 text-lg font-bold text-site hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
            >
              Contact us about access
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
