// Add or edit the games shown on the site here. Each game can use one or more gallery images.
export const games = [
  {
    slug: 'american-truck-simulator',
    title: 'American Truck Simulator',
    genre: 'Simulation',
    note: 'Open roads. Long hauls. Your own pace.',
    description: 'Take the wheel for long hauls across the American landscape, build your trucking business, and enjoy the open road.',
    images: [
      new URL('./american-truck-simulator/ats1.png', import.meta.url).href,
      new URL('./american-truck-simulator/ats2.png', import.meta.url).href,
      new URL('./american-truck-simulator/ats3.png', import.meta.url).href,
      new URL('./american-truck-simulator/ats4.png', import.meta.url).href,
      new URL('./american-truck-simulator/ats5.png', import.meta.url).href
    ]
  },
  {
    slug: 'deliver-at-all-costs',
    title: 'Deliver At All Costs',
    genre: 'Action',
    note: 'Make the delivery. Survive the detour.',
    description: 'A delivery run where the route can get messy and the cargo has to make it through. Browse the gallery for a few moments from the game.',
    images: [
      new URL('./deliver-at-all-costs/daac1.png', import.meta.url).href,
      new URL('./deliver-at-all-costs/daac2.png', import.meta.url).href,
      new URL('./deliver-at-all-costs/daac3.png', import.meta.url).href
    ]
  },
  {
    slug: 'deadline-delivery',
    title: 'Deadline Delivery',
    genre: 'Delivery',
    note: 'The clock is already ticking.',
    description: 'Pick up the package, find a way through, and get it to the finish. Browse the gallery for a few moments from the game.',
    images: [
      new URL('./deadline-delivery/dd1.png', import.meta.url).href,
      new URL('./deadline-delivery/dd2.png', import.meta.url).href,
      new URL('./deadline-delivery/dd3.png', import.meta.url).href,
      new URL('./deadline-delivery/dd4.png', import.meta.url).href,
      new URL('./deadline-delivery/dd5.png', import.meta.url).href,
      new URL('./deadline-delivery/dd6.png', import.meta.url).href
    ]
  },
  {
    slug: 'over-the-hill',
    title: 'Over the Hill',
    genre: 'Off-road',
    note: 'Take the long way home.',
    description: 'Pack light, follow the trails, and see where the road takes you. The best part of the trip is usually the bit you did not plan.',
    images: [
      new URL('./over-the-hill/oth1.png', import.meta.url).href,
      new URL('./over-the-hill/oth2.png', import.meta.url).href,
      new URL('./over-the-hill/oth3.png', import.meta.url).href
    ]
  },
  {
    slug: 'minecraft',
    title: 'Minecraft',
    genre: 'Sandbox',
    note: 'One more block. One more night.',
    description: 'Build a little, explore a lot, and see what turns up beyond the next hill. Browse the gallery for a few moments from the game.',
    images: [
      new URL('./minecraft/m1.png', import.meta.url).href,
      new URL('./minecraft/m2.png', import.meta.url).href,
      new URL('./minecraft/m3.png', import.meta.url).href
    ]
  },
  {
    slug: 'grand-theft-auto-v',
    title: 'Grand Theft Auto V',
    genre: 'Action',
    note: 'City lights. Open roads. Endless trouble.',
    description: 'Explore Los Santos, take on risky jobs, and make your own way through the city.',
    images: [
      new URL('./gta5/gta51.png', import.meta.url).href,
      new URL('./gta5/gta52.png', import.meta.url).href,
      new URL('./gta5/gta53.png', import.meta.url).href,
      new URL('./gta5/gta54.png', import.meta.url).href
    ]
  },
  {
    slug: 'call-of-duty-wwii',
    title: 'Call of Duty: WWII',
    genre: 'Action',
    note: 'A campaign on the front lines of World War II.',
    description: 'Follow a squad through the European front in a story-driven World War II campaign.',
    images: [
      new URL('./call-of-duty-wwii/cod1.png', import.meta.url).href,
      new URL('./call-of-duty-wwii/cod2.png', import.meta.url).href,
      new URL('./call-of-duty-wwii/cod3.png', import.meta.url).href,
      new URL('./call-of-duty-wwii/cod4.png', import.meta.url).href,
      new URL('./call-of-duty-wwii/cod5.png', import.meta.url).href
    ]
  }
];

export const genres = ['All games', 'Action', 'Delivery', 'Off-road', 'Sandbox', 'Simulation'];

