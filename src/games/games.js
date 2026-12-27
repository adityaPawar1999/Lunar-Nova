// Add or edit the games shown on the site here. Each game uses three gallery images.
export const games = [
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
      new URL('./deadline-delivery/dd1.jpg', import.meta.url).href,
      new URL('./deadline-delivery/deadline-delivery-2.png', import.meta.url).href,
      new URL('./deadline-delivery/deadline-delivery-3.png', import.meta.url).href
    ]
  },
  {
    slug: 'over-the-hill',
    title: 'Over the Hill',
    genre: 'Off-road',
    note: 'Take the long way home.',
    description: 'Pack light, follow the trails, and see where the road takes you. The best part of the trip is usually the bit you did not plan.',
    images: [
      new URL('./over-the-hill/overthehill1.png', import.meta.url).href,
      new URL('./over-the-hill/overthehill2.png', import.meta.url).href,
      new URL('./over-the-hill/overthehill3.png', import.meta.url).href
    ]
  },
  {
    slug: 'minecraft',
    title: 'Minecraft',
    genre: 'Sandbox',
    note: 'One more block. One more night.',
    description: 'Build a little, explore a lot, and see what turns up beyond the next hill. Browse the gallery for a few moments from the game.',
    images: [
      new URL('./minecraft/minecraft-1.webp', import.meta.url).href,
      new URL('./minecraft/minecraft-2.jpg', import.meta.url).href,
      new URL('./minecraft/minecraft-3.jpg', import.meta.url).href
    ]
  }
];

export const genres = ['All games', 'Action', 'Delivery', 'Off-road', 'Sandbox'];
