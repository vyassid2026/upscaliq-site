/**
 * CENTRAL BUSINESS CONFIGURATION
 * Every contact detail, CTA destination and integration ID lives here.
 * Values set to null are hidden on the site until the owner supplies them.
 */
export const site = {
  name: 'Upscaliq',
  legalName: 'Upscaliq', // [OWNER: confirm exact legal/trading name]
  url: 'https://www.upscaliq.com',
  positioning: 'Your Business Growth & Technology Partner',
  tagline: 'Think Growth. Build Smarter. Scale Better.',
  promise: 'From identifying the business problem to designing and implementing the solution.',
  description:
    'Upscaliq helps startups and growing businesses identify growth opportunities, improve operations, strengthen sales, build digital products and implement AI-powered solutions.',

  founder: {
    name: 'Siddharth Vyas',
    role: 'Founder',
    linkedin: null as string | null, // [OWNER: personal LinkedIn URL, optional]
  },

  contact: {
    email: 'support@upscaliq.com',
    phoneDisplay: '+91 98987 15528',
    phoneE164: '+919898715528',
    whatsapp: '919898715528',
    whatsappText: 'Hi Upscaliq, I would like to book a discovery call.',
    hours: 'Monday – Saturday, 9:00 am – 5:00 pm IST',
    location: 'Headquartered in India · Serving clients in India and internationally',
    address: null as string | null, // Not published unless the owner supplies one.
  },

  /** Real calendar booking link (Calendly / Google Appointment Schedule).
   *  While null, every "Book a Discovery Call" CTA goes to the contact form. */
  bookingUrl: null as string | null,

  social: {
    linkedin: 'https://www.linkedin.com/company/upscaliq/',
    instagram: 'https://www.instagram.com/upscaliq',
  },

  analytics: {
    /** GA4 measurement ID, e.g. "G-XXXXXXX". While null no analytics script loads. */
    ga4Id: null as string | null,
  },
};

export const bookHref = site.bookingUrl ?? '/contact/#talk';
export const whatsappHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappText)}`;
export const telHref = `tel:${site.contact.phoneE164}`;
export const mailHref = `mailto:${site.contact.email}`;
