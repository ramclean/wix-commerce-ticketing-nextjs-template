import { getWixClient } from '@app/hooks/useWixClientServer';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { media as wixMedia } from '@wix/sdk';
import EventGrid from '@app/components/EventGrid/EventGrid';

export default async function EventPage() {
  const wixClient = await getWixClient();
  const pastEvents: wixEvents.V3Event[] = [];
  const seenDates = new Set<string>();
  const venueDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const now = new Date();

  try {
    let page = await wixClient.wixEvents
      .queryEvents({
        fields: [wixEvents.RequestedFields.DETAILS],
      })
      .lt('dateAndTimeSettings.startDate', now)
      .limit(100)
      .ascending('dateAndTimeSettings.startDate', '_id')
      .find();
    while (true) {
      for (const event of page.items) {
        const start = event.dateAndTimeSettings?.startDate;
        if (!start || !event.mainImage) continue;
        const date = new Date(start);
        if (Number.isNaN(date.getTime()) || date >= now) continue;
        const day = venueDate.format(date);
        if (seenDates.has(day)) continue;
        seenDates.add(day);
        pastEvents.push(event);
      }
      if (!page.hasNext()) break;
      page = await page.next();
    }
  } catch (error) {
    console.error('Failed to fetch past events', error);
  }

  const eventImages = pastEvents
    .filter((event) => event.mainImage)
    .map((event) => wixMedia.getImageUrl(event.mainImage!).url);

  return <EventGrid eventImages={eventImages} />;
}
