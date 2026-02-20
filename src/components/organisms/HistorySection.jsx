import React from 'react';
import { motion } from 'framer-motion';
import Card from '@/components/atoms/Card.jsx';
import { HISTORICAL_PERIODS } from '@/utils/constants';

const HistorySection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {HISTORICAL_PERIODS.map((period, index) => (
        <motion.div
          key={period.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <Card className="p-8 h-full border-t-4 border-t-amber-500">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <period.icon size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-slate-900">{period.title}</h3>
            <p className="text-amber-600 font-semibold mb-4 text-sm uppercase tracking-wide">{period.period}</p>
            <p className="text-slate-600 leading-relaxed">{period.description}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default HistorySection;