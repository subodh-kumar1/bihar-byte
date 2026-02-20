import React from 'react';
import { motion } from 'framer-motion';
import { Sprout } from 'lucide-react';
import Card from '@/components/atoms/Card.jsx';
import Badge from '@/components/atoms/Badge.jsx';
import { SEASONAL_TIPS } from '@/utils/constants';

const FarmingTipsSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {SEASONAL_TIPS.map((season, index) => (
        <motion.div
          key={season.season}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <Card className="p-8 h-full border-t-4 border-t-emerald-500">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
              <Sprout size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-slate-900">{season.season}</h3>
            <p className="text-emerald-600 font-semibold mb-4">{season.months}</p>
            <div className="mb-6">
              <p className="text-sm font-semibold text-slate-700 mb-3">Main Crops:</p>
              <div className="flex flex-wrap gap-2">
                {season.crops.map((crop) => (
                  <Badge key={crop} variant="success" size="sm">{crop}</Badge>
                ))}
              </div>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-100">
              {season.tips}
            </p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default FarmingTipsSection;