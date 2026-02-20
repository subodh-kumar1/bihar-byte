import React from 'react';
import { motion } from 'framer-motion';
import AttractionCard from '@/components/molecules/AttractionCard.jsx';
import { ATTRACTIONS } from '@/utils/constants';

const AttractionsGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {ATTRACTIONS.map((attraction, index) => (
        <motion.div
          key={attraction.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="h-full"
        >
          <AttractionCard attraction={attraction} />
        </motion.div>
      ))}
    </div>
  );
};

export default AttractionsGrid;