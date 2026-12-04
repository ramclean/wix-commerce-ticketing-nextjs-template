import { getWixClient } from '@app/hooks//useWixClientServer';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { HomeScreen } from '@app/components/HomeScreen/HomeScreen';

export default async function Home() {
  const wixClient = await getWixClient();

  let events: wixEvents.V3Event[] = [];
  let futureEvents: wixEvents.V3Event[] = [];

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
        .eq('status', wixEvents.Status.UPCOMING)
        .ge('dateAndTimeSettings.startDate', new Date())
        .limit(100)
        .ascending('dateAndTimeSettings.startDate')
        .find()
    ).items;

    futureEvents = events;
  } catch (error) {
    console.error('Failed to fetch upcoming Wix events', error);
  }
  return <HomeScreen events={futureEvents} />;
}
