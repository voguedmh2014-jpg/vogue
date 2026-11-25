/** Single source of truth for salon business data. */

export interface BranchConfig {
  id: string;
  name: string;
  phoneDisplay: string;
  phoneHref: string;
  phoneIntl: string;
  whatsappUrl: string;
  addressLines: readonly string[];
  mapsUrl: string;
}

export const BRANCHES: readonly BranchConfig[] = [
  {
    id: 'kadri',
    name: 'KADRI',
    phoneDisplay: '87621 37704',
    phoneHref: 'tel:+918762137704',
    phoneIntl: '+91 87621 37704',
    whatsappUrl: 'https://wa.me/918762137704',
    addressLines: [
      'VijayShree Arcade,',
      'above Cochin Bakery,',
      'opposite Padua College,',
      'Kadri, Mangaluru\u00A0575004',
    ],
    mapsUrl: 'https://maps.app.goo.gl/GynjVv3JatYhEWun8',
  },
  {
    id: 'mannagudda',
    name: 'MANNAGUDDA',
    phoneDisplay: '91086 17612',
    phoneHref: 'tel:+919108617612',
    phoneIntl: '+91 91086 17612',
    whatsappUrl: 'https://wa.me/919108617612',
    addressLines: [
      'Mannagudda 3rd Cross Rd,',
      'Ballalbagh, Lalbagh,',
      'Mangaluru, Karnataka\u00A0575003',
    ],
    mapsUrl: 'https://maps.app.goo.gl/VmZWjcX1r2dMBiEJ9',
  },
];

export const HOURS_LINES = ['Every day,', '9:30 am to 8:00 pm'] as const;

export const INSTAGRAM = {
  handle: '@voguedmh',
  url: 'https://www.instagram.com/voguedmh/',
} as const;
