'use client';
import { wixEventsV2 as wixEvents } from '@wix/events';
import { Events } from '@app/components/Events/Events';
import testIds from '@app/utils/test-ids';
import Carousel from '@app/components/Carousel/Carousel';
import { VolunteeringSection } from '@app/components/VolunteeringSection/VolunteeringSection';
import { MembershipSection } from '@app/components/MembershipSection/MembershipSection';
import Link from 'next/link';

export function HomeScreen({ events }: { events: wixEvents.V3Event[] }) {
  return (
    <div className="relative mx-auto w-full max-w-[100vw] overflow-x-clip">
      <section className="relative overflow-hidden bg-zinc-900">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div
            className="flex min-h-[520px] flex-col justify-between bg-site px-6 py-10 sm:min-h-[580px] sm:px-12 sm:py-14 lg:min-h-[620px] lg:px-16"
            data-testid={testIds.HOME_PAGE.HEADER}
          >
            <div>
              <h1 className="max-w-[10ch] text-[clamp(3.75rem,10vw,7.5rem)] font-black uppercase leading-[0.82] tracking-[-0.06em]">
                DIY OR DIE
                <span className="mt-4 block text-red-500">SINCE 2013</span>
              </h1>
              <p className="mt-8 max-w-sm text-lg font-bold leading-tight text-zinc-800 sm:mt-10 sm:text-2xl">
                By the punks, for the punks.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-3 sm:mt-16">
              <Link href="/#events" className="btn-main">
                What&apos;s On?
              </Link>
              <Link href="/product-page/membership" className="btn-main">
                Membership
              </Link>
            </div>
          </div>

          <div className="relative">
            <Carousel
              images={[
                '/images/alPhotos/lughole1.JPG',
                '/images/alPhotos/lughole2.jpg',
                '/images/alPhotos/lughole4.jpg',
                '/images/alPhotos/lughole3.JPG',
                '/images/alPhotos/lughole6.JPG',
              ]}
            />
          </div>
        </div>
      </section>
      {events?.length ? (
        <div className="bg-zinc-900 text-site pt-16 sm:p-20" id="events">
          <Events events={events} />
          <div className=" w-full text-center border border-t border-red-400 p-4 my-4">
            <p>Fancy a trip down memory lane?</p>
            <Link href={'/past-events'}>
              <button className="btn-main mt-2">See past events</button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="text-3xl w-full text-center p-9 box-border max-w-4xl mx-auto">
          No events are currently planned, please check back later!
        </div>
      )}
      <>
        <MembershipSection />

        <VolunteeringSection />
      </>
    </div>
  );
}
