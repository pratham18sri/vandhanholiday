export interface SalesPhone {
  id: string;
  label: string;
  display: string;
  href: string;
}

export const CONTACT_CONFIG = {
  brandName: 'Vandan Holidays',
  tagline: 'Travel with Trust, Return with Memories.',
  officeLocation: 'Ahmedabad, India',
  salesPhones: [
    {
      id: 'sales-1',
      label: 'Sales & Enquiries',
      display: '+91 70966 80506',
      href: 'tel:+917096680506',
    },
    {
      id: 'sales-2',
      label: 'Sales & Reservations',
      display: '+91 90160 66250',
      href: 'tel:+919016066250',
    },
  ] as SalesPhone[],
  whatsapp: {
    enabled: true,
    numberDigits: '917096680506',
    display: '+91 70966 80506',
  },
  thailandEmergency: {
    label: 'Thailand · Emergency only',
    display: '+66 80 483 0046',
    href: 'tel:+66804830046',
    note: 'For Vandan Holidays travellers who need urgent assistance in Thailand.',
  },
  // Set to the confirmed sales email address once verified; omitted from UI when null.
  verifiedSalesEmail: null as string | null,
} as const;
