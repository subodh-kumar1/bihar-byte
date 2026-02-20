import React from 'react';
import { motion } from 'framer-motion';
import PersonalityCard from '@/components/molecules/PersonalityCard.jsx';
import { FAMOUS_PERSONALITIES } from '@/utils/constants';

const PersonalitiesGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {FAMOUS_PERSONALITIES.map((person, index) => (
        <motion.div
          key={person.name}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05, duration: 0.4 }}
          className="h-full"
        >
          <PersonalityCard person={person} />
        </motion.div>
      ))}
    </div>
  );
};

export default PersonalitiesGrid;