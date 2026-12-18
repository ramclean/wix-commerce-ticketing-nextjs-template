'use client';

import { useEffect, useState } from 'react';

// Each FormSubmit recipient needs to activate its form by email.
const enquiryTypes = [
  {
    id: 'general',
    label: 'General enquiry',
    email: 'lugholesheffield@gmail.com',
  },
  { id: 'booking', label: 'Event booking', email: 'lugholebooking@gmail.com' },
  {
    id: 'newsletter',
    label: 'Newsletter',
    email: 'lugholemailinglist@gmail.com',
  },
  {
    id: 'volunteering',
    label: 'Volunteering',
    email: 'lugholesheffield@gmail.com',
  },
  {
    id: 'access',
    label: 'Accessibility and support tickets',
    email: 'lugholesheffield@gmail.com',
  },
];

export function ContactForm() {
  const [type, setType] = useState('');
  const [returnUrl, setReturnUrl] = useState('');
  const [sent, setSent] = useState(false);
  const selected = enquiryTypes.find((item) => item.id === type);

  useEffect(() => {
    setReturnUrl(`${window.location.origin}/contact?sent=1`);
    setSent(new URLSearchParams(window.location.search).get('sent') === '1');
  }, []);

  const fieldClass =
    'mt-2 block w-full border-2 border-zinc-950 bg-white px-4 py-3 text-lg text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700';

  return (
    <form
      action={`https://formsubmit.co/${(selected ?? enquiryTypes[0]).email}`}
      method="POST"
      className="space-y-6"
    >
      {sent && (
        <p
          role="status"
          className="border-l-4 border-red-600 bg-white px-4 py-3 text-lg font-bold"
        >
          Your message has been sent. Thanks for getting in touch.
        </p>
      )}
      <input
        type="hidden"
        name="_subject"
        value={`Lughole contact: ${selected?.label ?? 'Enquiry'}`}
      />
      <input type="hidden" name="_template" value="table" />
      {returnUrl && <input type="hidden" name="_next" value={returnUrl} />}
      <div>
        <label htmlFor="enquiry-type" className="font-bold">
          Type of enquiry
        </label>
        <select
          id="enquiry-type"
          name="Enquiry type"
          required
          value={type}
          onChange={(event) => setType(event.target.value)}
          className={fieldClass}
        >
          <option value="" disabled>
            Choose an enquiry type
          </option>
          {enquiryTypes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="font-bold">
            Your name (optional)
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={120}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="font-bold">
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="font-bold">
          Your message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          maxLength={10000}
          className={fieldClass}
        />
      </div>
      <button
        type="submit"
        className="bg-zinc-950 px-7 py-3 text-lg font-bold text-site hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700"
      >
        Send enquiry
      </button>
    </form>
  );
}
