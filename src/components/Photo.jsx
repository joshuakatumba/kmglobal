// Free photos from Unsplash (unsplash.com/license), served by Unsplash in the right size for each screen.
// To use your own picture, put it in the public folder and write its path, for example '/team.jpg'.
export const PHOTOS = {
  helping: { src: '1739292774739-ee38cd9a5735', alt: 'A man helping a smiling woman with her laptop' },
  developers: { src: '1531482615713-2afd69097998', alt: 'Two developers working through code on a laptop and a large screen' },
  phone: { src: '1677935711525-1059c0cb9b44', alt: 'A smiling woman pointing at the phone in her hand' },
  servers: { src: '1717386255950-f7fbe05eb6c0', alt: 'Rows of computer equipment with cables' },
  shopkeeper: { src: '1748002369513-af0f999d9f1e', alt: 'A smiling shopkeeper in a yellow headscarf making coffee' },
  designer: { src: '1730130054404-c2bd8e7038c2', alt: 'A designer with a web page on his laptop and code on a large screen' },
  cafe: { src: '1739303987861-1b0c1104b747', alt: 'Two smiling women with a laptop in a cafe' },
  colours: { src: '1716471330459-063b3baf247e', alt: 'Colour samples spread out in a circle' },
  team: { src: '1739302750702-e26a61113758', alt: 'Three colleagues looking at a laptop together' },
  laptops: { src: '1739303987902-eccc301b09fc', alt: 'Two smiling women holding laptops' },
  message: { src: '1758519291531-e96279895745', alt: 'A man in a shirt and tie smiling at his phone' },
  market: { src: '1575303093127-18b3c4ef8c41', alt: 'A woman selling fresh tomatoes at her market stall' },
  crowd: { src: '1501386761578-eac5c94b800a', alt: 'A smiling man with his hand up in a concert crowd' },
  livingRoom: { src: '1631510083755-11ecb5172d81', alt: 'A sunny living room with a green sofa and bright cushions' },
  pastries: { src: '1483695028939-5bb13f8648b0', alt: 'Trays of fresh golden pastries' },
  nurse: { src: '/work/medicare.webp', alt: 'A nurse in blue scrubs caring for a patient' },
  consultation: { src: '/work/ondine.webp', alt: 'Two women talking during a consultation, one taking notes' },
  call: { src: '1758876202167-f81c995c3fdc', alt: 'A woman on the phone at her desk' },
};

const url = (src, w, ratio) => (src.startsWith('/') ? src : `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&q=70&w=${w}&h=${Math.round(w / ratio)}`);

/** framed adds the two corners of the kmglobal mark, in red and yellow, behind the picture. */
export function Photo({ name, ratio = 3 / 2, sizes = '100vw', framed = false, eager = false, className = '' }) {
  const { src, alt } = PHOTOS[name];
  const img = (
    <img src={url(src, 800, ratio)} srcSet={src.startsWith('/') ? undefined : [400, 640, 900, 1300].map((w) => `${url(src, w, ratio)} ${w}w`).join(', ')}
      sizes={sizes} width={800} height={Math.round(800 / ratio)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
  return <div className={`photo ${framed ? 'framed' : ''} ${className}`}>{img}</div>;
}
