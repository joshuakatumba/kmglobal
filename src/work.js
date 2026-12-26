// The projects shown on "Our work" and on the home page. To add one:
// 1. put a screenshot (1000 pixels wide) in src/assets/work, and import it below
// 2. copy a block, change the words, and set `link` to the live address
//    (leave `link` empty while there is nothing for visitors to see; the button then asks for a demo)
import tundagula from './assets/work/tundagula.webp';
import ticketyo from './assets/work/ticketyo.webp';
import crestline from './assets/work/crestline.webp';
import maison from './assets/work/maison.webp';

export const PROJECTS = [
  {
    id: 'tundagula', name: 'TundaGula', kind: 'Online marketplace', address: 'tundagula.com', link: 'https://tundagula.com',
    image: tundagula, height: 1566, tone: 'blue',
    short: 'A farm marketplace with mobile money escrow.',
    text: 'A marketplace that connects farmers in Uganda with buyers. Farmers list their produce, buyers order directly, and the money is held safely until delivery is confirmed.',
    points: ['Mobile money held in escrow', 'Crop prices in Uganda shillings', 'Accounts for farmers and for buyers'],
  },
  {
    id: 'ticket-yo', name: 'Ticket yo', kind: 'Ticket booking platform', address: 'ticketyo.vercel.app', link: 'https://ticketyo.vercel.app',
    image: ticketyo, height: 625, tone: 'sun',
    short: 'Event tickets with a QR pass for every guest.',
    text: 'People buy a ticket online and get a QR pass on their phone. Organizers follow sales as they happen, and staff scan guests in at the gate.',
    points: ['Regular, VIP and student tickets', 'Sales dashboard for organizers', 'Gate scanner that also works offline'],
  },
  {
    id: 'crestline', name: 'Crestline', kind: 'Interior design website', address: 'crestline-blush.vercel.app', link: 'https://crestline-blush.vercel.app',
    image: crestline, height: 2270, tone: 'night',
    short: 'A calm, photo-led site for an interior studio.',
    text: 'A website for a home and interior design studio. Large photos do the talking, and every service leads straight to an enquiry.',
    points: ['Services that visitors can filter', 'Enquiries that start from each service', 'Book a consultation from any page'],
  },
  {
    id: 'maison-sucree', name: 'Maison Sucrée', kind: 'Bakery platform', address: 'Maison Sucrée', link: '',
    image: maison, height: 625, tone: 'red',
    short: 'An online home for a bakery and sweet shop.',
    text: 'A platform for a bakery and sweet shop, where each customer signs in to their own account. Ask us and we will walk you through it.',
    points: ['Customer accounts', 'Made for bakeries and sweet shops'],
  },
];
