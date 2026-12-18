import Image from 'next/image';
import { ContactForm } from '@app/components/ContactForm/ContactForm';

export default function ContactPage() {
  return (
    <div className="bg-site text-zinc-950">
      <header className="relative isolate overflow-hidden bg-zinc-950 px-6 py-14 text-site sm:px-12 sm:py-20 lg:px-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-20 h-[28rem] w-[28rem] rounded-full bg-red-500/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl">
          <h1 className="overflow-visible text-[clamp(3rem,8vw,7.5rem)] font-black uppercase leading-[0.86] tracking-[-0.06em]">
            Contact
          </h1>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-12 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-20 lg:px-20">
        <section aria-labelledby="enquiry-heading">
          <h2
            id="enquiry-heading"
            className="mb-7 overflow-visible text-[clamp(2rem,4vw,4rem)] font-black uppercase leading-[0.9] tracking-[-0.06em]"
          >
            Give us a shout
          </h2>
          <ContactForm />
        </section>

        <aside aria-labelledby="visit-heading" className="min-w-0">
          <div className="relative aspect-[1.4] overflow-hidden bg-zinc-950">
            <Image
              src="/images/alPhotos/contact-shout.jpg"
              alt="A performer with a microphone among the crowd at The Lughole"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover"
            />
          </div>
          <div className="mt-7 border-t-2 border-zinc-950 pt-5">
            <h2
              id="visit-heading"
              className="overflow-visible text-2xl font-bold uppercase"
            >
              Find us
            </h2>
            <address className="mt-3 text-lg not-italic leading-relaxed">
              The Lughole
              <br />
              140-146 Harvest Lane
              <br />
              Sheffield
              <br />
              S3 8EF
              <br />
              United Kingdom
            </address>
          </div>
          <div className="mt-7 border-t-2 border-zinc-950 pt-5">
            <h2 className="overflow-visible text-2xl font-bold uppercase">
              Email directly
            </h2>
            <ul className="mt-3 space-y-3 text-base">
              <li>
                General{' '}
                <a
                  className="block break-all underline underline-offset-4"
                  href="mailto:lugholesheffield@gmail.com"
                >
                  lugholesheffield@gmail.com
                </a>
              </li>
              <li>
                Event booking{' '}
                <a
                  className="block break-all underline underline-offset-4"
                  href="mailto:lugholebooking@gmail.com"
                >
                  lugholebooking@gmail.com
                </a>
              </li>
              <li>
                Newsletter{' '}
                <a
                  className="block break-all underline underline-offset-4"
                  href="mailto:lugholemailinglist@gmail.com"
                >
                  lugholemailinglist@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
