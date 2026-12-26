import { motion } from 'motion/react';
import { Link } from '../lib/router';

const MotionLink = motion.create(Link);
const press = { whileTap: { scale: 0.95 }, transition: { type: 'spring', stiffness: 600, damping: 18 } };

/** kind: "blue", "light" (yellow) or "line". Give it `to` for a link, or leave it out for a form button. */
export function Button({ kind = 'blue', to, className = '', ...rest }) {
  const props = { className: `btn btn-${kind} ${className}`, ...press, ...rest };
  return to ? <MotionLink to={to} {...props} /> : <motion.button {...props} />;
}
