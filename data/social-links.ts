export interface SocialLink {
  name: string;
  url: string;
  handle: string;
  note?: string;
  icon: string;
  category: 'social' | 'venture' | 'code';
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/anshgandhi68-sys',
    handle: 'github.com/anshgandhi68-sys',
    icon: 'solar:code-file-bold-duotone',
    category: 'code'
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ansh-a-gandhi-76257b420/',
    handle: 'ansh-a-gandhi-76257b420',
    icon: 'solar:user-id-bold-duotone',
    category: 'social'
  },
  {
    name: 'flomera.in',
    url: 'https://polyglot-one-mauve.vercel.app',
    handle: 'polyglot-one-mauve.vercel.app',
    note: 'Old name: Polyglot',
    icon: 'solar:chat-round-call-bold-duotone',
    category: 'venture'
  },
  {
    name: 'Workivo',
    url: 'https://workivo.in',
    handle: 'workivo.in',
    icon: 'solar:shop-bold-duotone',
    category: 'venture'
  },
  {
    name: 'Evalipie',
    url: 'https://www.evalipie.in',
    handle: 'evalipie.in',
    icon: 'solar:shield-user-bold-duotone',
    category: 'venture'
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/anshhgandhii_/',
    handle: '@anshhgandhii_',
    icon: 'solar:camera-bold-duotone',
    category: 'social'
  }
];

export const contactDetails = {
  email: 'anshgandhi68@gmail.com',
  ventureEmail: 'connect@workivo.in',
  location: 'India',
  timezone: 'IST (UTC +5:30)',
  availability: 'Open for software engineering internships, applied AI collaborations, and venture discussions'
};
