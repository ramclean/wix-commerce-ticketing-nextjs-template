'use client';
import { WixMediaImage } from '@app/components/Image/WixMediaImage';
import { getDatePart } from '@app/utils/date-formatter';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { useState } from 'react';
import testIds from '@app/utils/test-ids';
import { EventDescription } from '@app/components/EventDescription/EventDescription';

export const Events = ({ events }: { events: wixEvents.V3Event[] }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <div
      className="mx-auto max-w-5xl px-6 sm:px-0"
      data-testid={testIds.TICKET_LIST.CONTAINER}
    >
      <h1 className="text-center text-4xl uppercase sm:text-left sm:text-5xl">
        Events
      </h1>
      <div className="py-10">
        {events.map((event) => {
          const id = event._id!;
          const isOpen = !!expanded[id];
          const start = new Date(event.dateAndTimeSettings?.startDate!);
          const zone = event.dateAndTimeSettings?.timeZoneId;
          const address = (
            event.location?.address as { formatted?: string } | undefined
          )?.formatted;
          return (
            <article
              data-testid={testIds.TICKET_ITEM.CONTAINER}
              className="border-b border-site/30 py-5 last:border-0"
              key={id}
            >
              <div className="grid items-center gap-4 sm:grid-cols-[80px_72px_minmax(0,1fr)_auto] sm:gap-6">
                <div className="h-40 w-full overflow-hidden sm:h-20 sm:w-20">
                  <WixMediaImage
                    media={event.mainImage}
                    width={300}
                    height={300}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-4xl leading-none">
                    {getDatePart(start, 'day', zone!)}
                  </span>
                  <span className="flex flex-col text-xs leading-tight">
                    <span className="text-site/70">
                      {getDatePart(start, 'weekday', zone!)}
                    </span>
                    <span>{getDatePart(start, 'month', zone!)}</span>
                  </span>
                </div>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`event-details-${id}`}
                  className="group flex items-start gap-3 text-left text-xl leading-tight hover:text-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400 sm:text-2xl"
                  onClick={() =>
                    setExpanded((previous) => ({
                      ...previous,
                      [id]: !previous[id],
                    }))
                  }
                >
                  <span>{event.title}</span>
                  <svg
                    className={`mt-1 h-5 w-5 shrink-0 transition-transform motion-reduce:transition-none ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </button>
                <a
                  data-testid={testIds.TICKET_ITEM.SELECT_CTA}
                  className="btn-main h-fit w-full rounded-2xl text-center sm:w-auto"
                  href={`/events/${event.slug}`}
                >
                  Buy Tickets
                </a>
              </div>
              <div
                id={`event-details-${id}`}
                hidden={!isOpen}
                className="mt-5 border-l-2 border-red-500 pl-4 sm:ml-[104px] sm:pl-6"
              >
                <div className="mb-5 space-y-1 text-base text-site/80">
                  {event.dateAndTimeSettings?.formatted?.dateAndTime && (
                    <p>{event.dateAndTimeSettings.formatted.dateAndTime}</p>
                  )}
                  {address && <p>{address}</p>}
                </div>
                <div className="max-w-3xl text-base leading-relaxed sm:text-lg">
                  <EventDescription event={event} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
