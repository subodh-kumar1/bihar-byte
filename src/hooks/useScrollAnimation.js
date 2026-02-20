import { useInView } from 'framer-motion';
import { useRef } from 'react';

export const useScrollAnimation = (options = { once: true, amount: 0.3 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, options);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return { ref, isInView, variants };
};