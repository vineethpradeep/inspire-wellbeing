import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Inspire Wellbeing',
    short_name: 'Inspire',
    description: 'Movement and sound-based wellbeing workshops and booking.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    lang: 'en-GB',
    background_color: '#FEF9EF',
    theme_color: '#99582A',
    icons: [
      { src: '/icons/192', sizes: '192x192', type: 'image/png' },
      { src: '/icons/512', sizes: '512x512', type: 'image/png' },
      { src: '/icons/512', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Booking calendar', url: '/timetable' },
      { name: 'Contact', url: '/contact' },
    ],
  };
}
