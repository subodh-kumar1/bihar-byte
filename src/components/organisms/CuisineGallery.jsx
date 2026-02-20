import React from 'react';
import { motion } from 'framer-motion';
import { Utensils } from 'lucide-react';
import Card from '@/components/atoms/Card.jsx';
import Badge from '@/components/atoms/Badge.jsx';
import { CUISINE } from '@/utils/constants';

const CuisineGallery = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {CUISINE.map((dish, index) => (
        <motion.div
          key={dish.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05, duration: 0.4 }}
        >
          <Card className="p-6 h-full hover:border-amber-300">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <Utensils size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{dish.name}</h3>
                <Badge variant="secondary" size="sm">{dish.type}</Badge>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed">{dish.description}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default CuisineGallery;