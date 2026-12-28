export const SITE = {
  name: 'Elian Daiva',
  title: 'elianalien',
  description: 'This is a personal website of Elian Daiva.',
  url: 'https://eliandaiva.com',
  defaultImage: '/assets/images/utility_pics/IMG_0821.jpg',
  bio: 'Elian spent his free time playing football video games. Sometimes he doing it while watching football simultaneously, and most of the time he missed the goals on both screens.',
  social: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/eliandaiva/' },
    { name: 'GitHub', url: 'https://github.com/elianalien' },
    { name: 'Email', url: 'mailto:daivaelian@outlook.com' },
    // { name: 'Twitter', url: 'https://twitter.com/elianalien' },
    // { name: 'Instagram', url: 'https://www.instagram.com/elianalien/' },
  ],
};

export const slugifyTag = (t: string) => t.trim().toLowerCase().replace(/\s+/g, '-');
