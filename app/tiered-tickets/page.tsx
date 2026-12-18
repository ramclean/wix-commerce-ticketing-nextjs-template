export const metadata = {
  title: 'Tiered Ticketing | The Lughole',
};

const tiers = [
  {
    name: 'Standard',
    description:
      'The usual admission price, generally calculated from the minimum cost of putting on the event.',
  },
  {
    name: 'Concession',
    description:
      'For people who are out of work or underemployed, have little or no disposable income, or qualify for government or voluntary assistance.',
  },
  {
    name: 'Solidarity',
    description:
      'For people with extra disposable income who would like to contribute towards subsidising concession tickets.',
  },
];

export default function TieredTicketsPage() {
  return (
    <div className="bg-site text-zinc-950">
      <header className="relative isolate overflow-hidden bg-zinc-950 px-6 py-14 text-site sm:px-12 sm:py-20 lg:px-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-red-500/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl">
          <h1 className="text-[clamp(2rem,8vw,7.5rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]">
            Tiered ticketing
          </h1>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-12 sm:py-20">
        <section aria-labelledby="trial-heading">
          <h2
            id="trial-heading"
            className="text-3xl font-black uppercase leading-tight tracking-[-0.04em] sm:text-5xl"
          >
            Tiered ticket trial
          </h2>
          <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed sm:text-xl">
            <p>
              The Lughole and its event promoters work on a not-for-profit
              basis. Neither builds a profit share into ticket prices.
            </p>
            <p>
              Alongside that approach, The Lughole introduced an income-based
              ticketing trial, with three ticket options at some events.
            </p>
          </div>
        </section>

        <section aria-label="Ticket tiers" className="mt-10 sm:mt-14">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              className="grid gap-3 border-t-2 border-zinc-950 py-6 sm:grid-cols-[minmax(0,1fr)_2fr] sm:gap-8 sm:py-8"
            >
              <h3 className="text-2xl font-black uppercase leading-tight tracking-[-0.04em] sm:text-3xl">
                <span className="text-red-700">Tier {index + 1}</span>{' '}
                {tier.name}
              </h3>
              <p className="text-lg leading-relaxed sm:text-xl">
                {tier.description}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
