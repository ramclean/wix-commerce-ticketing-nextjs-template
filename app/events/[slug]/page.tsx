import { media as wixMedia } from '@wix/sdk';
import Link from 'next/link';
import { TicketsTable } from '@app/components/Table/Table.client';
import { getWixClient } from '@app/hooks/useWixClientServer';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { Schedule } from '@app/components/Schedule/Schedule';
import { TicketDefinitionExtended } from '@app/types/ticket';
import testIds from '@app/utils/test-ids';
import {
  EventDescription,
  hasEventDescription,
} from '@app/components/EventDescription/EventDescription';

// Event data, ticket availability and reservation state are live Wix data.
// Do not call Wix while collecting build-time static parameters.
export const dynamic = 'force-dynamic';

export default async function EventPage({ params }: any) {
  if (!params.slug) {
    return;
  }
  const wixClient = await getWixClient();
  const { items: events } = await wixClient.wixEvents
    .queryEvents({
      fields: [
        wixEvents.RequestedFields.DETAILS,
        wixEvents.RequestedFields.TEXTS,
        wixEvents.RequestedFields.REGISTRATION,
        wixEvents.RequestedFields.AGENDA,
      ],
    })
    .limit(1)
    .eq('slug', decodeURIComponent(params.slug))
    .find();
  const event = events?.length ? events![0] : null;

  const tickets =
    event &&
    ((
      await wixClient.eventOrders.queryAvailableTickets({
        filter: { eventId: event._id },
        offset: 0,
        limit: 100,
        sort: 'orderIndex:asc',
      })
    ).definitions?.map((ticket) => ({
      ...ticket,
      canPurchase:
        ticket.limitPerCheckout! > 0 &&
        (!ticket.salePeriod ||
          (new Date(ticket.salePeriod.endDate!) > new Date() &&
            new Date(ticket.salePeriod.startDate!) < new Date())),
    })) as TicketDefinitionExtended[]);
  const schedule =
    event &&
    (await wixClient.schedule.listScheduleItems({
      eventId: [event._id!],
      limit: 100,
    }));

  if (!event) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h1 className="text-4xl font-black uppercase">Event not found</h1>
        <a href="/events" className="mt-6 inline-block underline">
          See events
        </a>
      </div>
    );
  }

  const imageUrl = event.mainImage
    ? wixMedia.getImageUrl(event.mainImage).url
    : null;
  const status = event.registration?.status;
  const openTickets =
    status === wixEvents.RegistrationStatusStatus.OPEN_TICKETS;
  const showTicketsTable =
    openTickets ||
    status === wixEvents.RegistrationStatusStatus.CLOSED_MANUALLY;
  const externalUrl =
    status === wixEvents.RegistrationStatusStatus.OPEN_EXTERNAL
      ? event.registration?.external?.url
      : null;
  const closed = [
    wixEvents.RegistrationStatusStatus.CLOSED_MANUALLY,
    wixEvents.RegistrationStatusStatus.CLOSED_AUTOMATICALLY,
  ].includes(status!);
  let otherEvents: wixEvents.V3Event[] = [];
  try {
    const upcoming = await wixClient.wixEvents
      .queryEvents({ fields: [wixEvents.RequestedFields.DETAILS] })
      .eq('status', wixEvents.Status.UPCOMING)
      .ge('dateAndTimeSettings.startDate', new Date())
      .limit(100)
      .ascending('dateAndTimeSettings.startDate')
      .find();
    otherEvents = upcoming.items
      .filter((item) => item._id !== event._id && item.slug)
      .slice(0, 4);
  } catch (error) {
    console.error('Failed to fetch other upcoming events', error);
  }

  return (
    <article
      data-testid={testIds.TICKET_DETAILS_PAGE.CONTAINER}
      className="bg-site text-zinc-950"
    >
      <header className="relative isolate overflow-hidden bg-zinc-950 text-site">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-red-500/25 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,0.85fr)] lg:gap-8 lg:px-12 lg:py-20 xl:px-20">
          <div className="min-w-0">
            <a
              href="/events"
              className="mb-6 inline-block text-sm font-bold text-site underline decoration-red-500 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
            >
              ← All events
            </a>
            <h1
              data-testid={testIds.TICKET_DETAILS_PAGE.HEADER}
              className="break-words text-balance text-[clamp(2.5rem,4.5vw,5.5rem)] font-black uppercase leading-[0.95] tracking-[-0.055em]"
            >
              {event.title}
            </h1>
            {event.shortDescription && (
              <p className="mt-6 max-w-xl border-l-4 border-red-500 pl-5 text-lg leading-relaxed sm:text-2xl">
                {event.shortDescription}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {openTickets && (
                <a
                  href="#tickets"
                  className="inline-block bg-red-500 px-7 py-4 text-lg font-bold text-zinc-950 hover:bg-site focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
                >
                  Buy tickets ↓
                </a>
              )}
              {externalUrl && (
                <a
                  href={externalUrl}
                  className="inline-block bg-red-500 px-7 py-4 text-lg font-bold text-zinc-950 hover:bg-site focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
                >
                  Buy tickets
                </a>
              )}
              {closed && (
                <p className="border border-site/50 px-4 py-3">
                  Registration is closed
                </p>
              )}
            </div>
          </div>
          {imageUrl && (
            <div className="mx-auto w-full max-w-[32rem] lg:mx-0 lg:ml-auto lg:max-w-[24rem]">
              <img
                src={imageUrl}
                alt={`${event.title} event poster`}
                className="block h-auto max-h-[32rem] w-full object-contain"
              />
            </div>
          )}
        </div>
      </header>

      <div
        className={`mx-auto grid max-w-7xl gap-10 px-6 py-10 sm:px-12 sm:py-16 lg:gap-16 lg:px-20 ${
          showTicketsTable
            ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
            : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]'
        }`}
      >
        {(hasEventDescription(event) || !!schedule?.items?.length) && (
          <div
            className={`min-w-0 space-y-10 ${
              showTicketsTable ? '' : 'order-2'
            }`}
          >
            {hasEventDescription(event) && (
              <section className="border-t-2 border-zinc-950 pt-5">
                <h2 className="text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl">
                  About the event
                </h2>
                <div className="font-helvetica mt-5 break-words text-base leading-relaxed sm:text-lg [&_a]:text-red-700 [&_a]:underline [&_a]:underline-offset-2 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">
                  <EventDescription event={event} />
                </div>
              </section>
            )}
            {schedule?.items?.length ? (
              <section className="border-t-2 border-zinc-950 pt-5">
                <h2 className="mb-3 text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl">
                  Schedule
                </h2>
                <Schedule items={schedule.items} slug={event.slug!} />
              </section>
            ) : null}
          </div>
        )}

        <aside
          className={`min-w-0 border-t-2 border-zinc-950 pt-5 ${
            showTicketsTable ? '' : 'order-1'
          }`}
        >
          <h2 className="text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl">
            Time &amp; location
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed">
            {event.dateAndTimeSettings?.formatted?.dateAndTime && (
              <p>{event.dateAndTimeSettings.formatted.dateAndTime}</p>
            )}
            {event.location?.name && (
              <p className="font-bold">{event.location.name}</p>
            )}
            <p className="break-words">
              {typeof event.location?.address === 'object' &&
              event.location.address
                ? (event.location.address as { formatted?: string }).formatted
                : event.location?.address}
            </p>
          </div>
        </aside>

        {showTicketsTable && (
          <section
            aria-label="Tickets"
            className="min-w-0 border-t-2 border-zinc-950 pt-5 lg:col-span-2"
          >
            <h2 className="text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl">
              Tickets
            </h2>
            <TicketsTable tickets={tickets ?? []} event={event} />
          </section>
        )}
      </div>
      {otherEvents.length > 0 && (
        <section
          className="mx-auto max-w-7xl px-6 pb-12 sm:px-12 sm:pb-16 lg:px-20"
          aria-labelledby="other-events-heading"
        >
          <div className="border-t-2 border-zinc-950 pt-5">
            <h2
              id="other-events-heading"
              className="text-3xl font-black uppercase tracking-[-0.04em] sm:text-4xl"
            >
              Other events
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {otherEvents.map((item) => (
                <Link
                  key={item._id}
                  href={`/events/${item.slug}`}
                  className="group min-w-0 border-b border-zinc-950 pb-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
                >
                  {item.mainImage && (
                    <img
                      src={wixMedia.getScaledToFillImageUrl(
                        item.mainImage,
                        600,
                        450,
                        {}
                      )}
                      alt=""
                      className="aspect-[4/3] w-full object-cover"
                    />
                  )}
                  {item.dateAndTimeSettings?.formatted?.dateAndTime && (
                    <p className="mt-3 text-sm font-bold">
                      {item.dateAndTimeSettings.formatted.dateAndTime}
                    </p>
                  )}
                  <h3 className="mt-2 break-words text-xl font-black uppercase leading-tight group-hover:text-red-700 sm:text-2xl">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
