// The projects shown on "Our work" and on the home page. To add one:
// 1. add its picture to the PHOTOS list in src/components/Photo.jsx
// 2. copy a block below, change the words, and set `link` to the live address
//    (leave `link` empty while there is nothing for visitors to see; the button then asks for a demo)
export const PROJECTS = [
  {
    id: 'tundagula', name: 'TundaGula', kind: 'Online marketplace', link: 'https://tundagula.com',
    photo: 'market',
    short: 'A farm marketplace with mobile money escrow.',
    text: 'A marketplace that connects farmers in Uganda with buyers. Farmers list their produce, buyers order directly, and the money is held safely until delivery is confirmed.',
    points: ['Mobile money held in escrow', 'Crop prices in Uganda shillings', 'Accounts for farmers and for buyers'],
  },
  {
    id: 'ticket-yo', name: 'Ticket yo', kind: 'Ticket booking platform', link: 'https://ticketyo.vercel.app',
    photo: 'crowd',
    short: 'Event tickets with a QR pass for every guest.',
    text: 'People buy a ticket online and get a QR pass on their phone. Organizers follow sales as they happen, and staff scan guests in at the gate.',
    points: ['Regular, VIP and student tickets', 'Sales dashboard for organizers', 'Gate scanner that also works offline'],
  },
  {
    id: 'crestline', name: 'Crestline', kind: 'Interior design website', link: 'https://crestline-blush.vercel.app',
    photo: 'livingRoom',
    short: 'A calm, photo-led site for an interior studio.',
    text: 'A website for a home and interior design studio. Large photos do the talking, and every service leads straight to an enquiry.',
    points: ['Services that visitors can filter', 'Enquiries that start from each service', 'Book a consultation from any page'],
  },
  {
    id: 'maison-sucree', name: 'Maison Sucrée', kind: 'Bakery platform', link: '',
    photo: 'pastries',
    short: 'An online home for a bakery and sweet shop.',
    text: 'A platform for a bakery and sweet shop, where each customer signs in to their own account. Ask us and we will walk you through it.',
    points: ['Customer accounts', 'Made for bakeries and sweet shops'],
  },
  {
    id: 'medicare', name: 'Medicare', kind: 'Online hospital demo', link: 'https://medicare-online-hospital.vercel.app',
    photo: 'nurse',
    short: 'Book a doctor by video, by phone or in person.',
    text: 'A concept online hospital. Patients pick a department and a doctor, choose a free time, and change or cancel the visit later. The doctors are made up, so try a booking.',
    points: ['Search doctors by name, problem or language', 'Video, phone and hospital visits', 'Move or cancel a visit at any time'],
  },
  {
    id: 'ondine-clinic', name: 'Ondine Clinic', kind: 'Clinic website demo', link: 'https://ondine-clinic.vercel.app',
    photo: 'consultation',
    short: 'A calm, clear website for a surgery clinic.',
    text: 'A concept website for a plastic surgery clinic. Each operation has its own page with recovery time and risks, and drawings show what surgery changes.',
    points: ['A page for each of 8 operations', 'Before and after drawings you can drag', 'Consultation request form'],
  },
];
