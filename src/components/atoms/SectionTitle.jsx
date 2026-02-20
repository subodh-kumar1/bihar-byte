import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

const SectionTitle = ({ title, subtitle, align = 'center', className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("mb-12", align === 'center' ? 'text-center' : 'text-left', className)}
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-amber-500 via-emerald-500 to-blue-600 bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={cn(
        "h-1 w-20 bg-gradient-to-r from-amber-500 to-blue-600 rounded-full mt-4",
        align === 'center' ? 'mx-auto' : ''
      )} />
    </motion.div>
  );
};

export default SectionTitle;