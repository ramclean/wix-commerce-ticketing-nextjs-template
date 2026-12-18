import { getWixClient } from '@app/hooks/useWixClientServer';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { media as wixMedia } from '@wix/sdk';
import EventGrid from '@app/components/EventGrid/EventGrid';

export default async function EventPage() {
  const wixClient = await getWixClient();
  let events: wixEvents.V3Event[] = [];
  let pastEvents: wixEvents.V3Event[] = [];

  try {
    events = (
      await wixClient.wixEvents
        .queryEvents({
          fields: [
            wixEvents.RequestedFields.DETAILS,
            wixEvents.RequestedFields.TEXTS,
            wixEvents.RequestedFields.REGISTRATION,
            wixEvents.RequestedFields.AGENDA,
          ],
        })
        .limit(100)
        .ascending('dateAndTimeSettings.startDate')
        .find()
    ).items;

    // Keep only events that have already happened for the archive.
    pastEvents = events.filter((event) => {
      if (event.dateAndTimeSettings?.startDate !== undefined) {
        const eventDate = new Date(event.dateAndTimeSettings.startDate);
        return eventDate < new Date();
      }
      return false;
    });
  } catch (e) {}

  const eventImages = pastEvents
    .filter((event) => event.mainImage)
    .map((event) => wixMedia.getImageUrl(event.mainImage!).url);

  return <EventGrid eventImages={eventImages} />;
}
