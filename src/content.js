import { Code, Headset, MonitorSmartphone, Palette, PenTool, Search, Server, ShoppingBag, Smartphone, UsersRound, Wrench, Puzzle } from 'lucide-react';

// All the wording and settings you are likely to change are in this file.

export const EMAIL = 'solutions@kmglobal.com';

// Paste a Formspree / Web3Forms address here to receive messages directly.
// While it is empty, the forms open the visitor's email app with the message filled in.
export const FORM_ENDPOINT = '';

export const PAGES = {
  '/': {
    label: 'Home',
    title: 'kmglobal technologies - IT company and business technology solutions',
    description: 'kmglobal technologies is an IT company. We provide business technology solutions: websites, online shops, mobile apps, web hosting, branding and IT support.',
  },
  '/services': {
    label: 'Solutions',
    title: 'Business technology solutions - kmglobal technologies',
    description: 'IT support, web development, mobile apps, web hosting, online shops, web design, Google Search (SEO) and branding for businesses.',
  },
  '/work': {
    label: 'Our work',
    title: 'Our work - kmglobal technologies',
    description: 'Projects by kmglobal technologies: the TundaGula farm marketplace, Ticket yo event tickets, the Crestline interior design website and a bakery platform.',
  },
  '/about': {
    label: 'Why us',
    title: 'Why us - kmglobal technologies',
    description: 'Why businesses choose kmglobal technologies as their IT company: solutions built around how you work, one team for everything, and simple support.',
  },
  '/contact': {
    label: 'Contact',
    title: 'Contact - kmglobal technologies',
    description: 'Tell kmglobal technologies what your business needs: IT support, a website, an app, an online shop, hosting or branding.',
  },
  '/404': { title: 'Page not found - kmglobal technologies', description: 'This page does not exist.' },
};

export const SERVICES = [
  { id: 'it-support', icon: Headset, photo: 'helping', name: 'IT Support', text: 'Practical help with business email, Wi-Fi, computers and daily tech, explained without confusing terms.' },
  { id: 'web-development', icon: Code, photo: 'developers', name: 'Web Development', text: 'Websites and web systems with working parts, such as booking forms, customer accounts and pages you can update.' },
  { id: 'mobile-apps', icon: Smartphone, photo: 'phone', name: 'Mobile Apps', text: 'An app for your customers or your staff, built around how your business works.' },
  { id: 'web-hosting', icon: Server, photo: 'servers', name: 'Web Hosting', text: 'A home for your website, with your own web address.' },
  { id: 'online-shops', icon: ShoppingBag, photo: 'shopkeeper', name: 'Online Shops', text: 'Sell your products online, with a basket, checkout and order list.' },
  { id: 'web-design', icon: PenTool, photo: 'designer', name: 'Web Design', text: 'Pages that look like your business and make it easy to call, book or buy.' },
  { id: 'seo', icon: Search, photo: 'cafe', name: 'Google Search (SEO)', short: 'Google Search', text: 'Help Google understand what you offer and where you are, so nearby customers can find you.' },
  { id: 'branding', icon: Palette, photo: 'colours', name: 'Branding', text: 'A logo and look that people recognize, used the same way everywhere.' },
];

export const STEPS = [
  { icon: Search, title: 'Get found', text: 'A website that customers can find on Google, and trust when they open it.' },
  { icon: ShoppingBag, title: 'Sell and take orders online', text: 'An online shop with a basket, checkout and order list, open even after you close.' },
  { icon: MonitorSmartphone, title: 'Run your work from your phone', text: 'Mobile apps for your staff or your customers, built around how you already work.' },
  { icon: Wrench, title: 'Get help when something breaks', text: 'Hosting, email, Wi-Fi and daily tech, looked after by the team that set it up.' },
];

export const REASONS = [
  { icon: Puzzle, title: 'Built around your business', text: 'We start with how you work, then choose the technology that fits. Not the other way round.' },
  { icon: UsersRound, title: 'One team for everything', text: 'Website, apps, hosting, branding and IT support from one provider, so all the parts work together.' },
  { icon: Headset, title: 'Simple support', text: 'Practical help with your website, business email, and daily tech without confusing terms.' },
];
