import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/utils/helpers';

const AdBanner = ({ size = 'banner', className = '' }) => {
  const [isVisible, setIsVisible] = useState(true);

  const sizeClasses = {
    banner: 'h-24 md:h-32 w-full',
    sidebar: 'h-64 md:h-96 w-full',
    inline: 'h-40 md:h-48 w-full',
    square: 'h-64 w-64',
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className={cn(
          `relative ${sizeClasses[size]} bg-gradient-to-br from-slate-100 to-slate-200 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center overflow-hidden group`,
          className
        )}
      >
        <button 
          onClick={(e) => {
            e.preventDefault();
            setIsVisible(false);
          }}
          className="absolute top-2 right-2 p-1 bg-white/50 hover:bg-white rounded-full text-slate-500 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
          aria-label="Close advertisement"
        >
          <X size={16} />
        </button>
        
        <div className="text-center px-4">
          <p className="text-slate-500 font-semibold text-sm md:text-base">Advertisement Space</p>
          <p className="text-slate-400 text-xs mt-1">
            {size === 'banner' && '728 x 90'}
            {size === 'sidebar' && '300 x 600'}
            {size === 'inline' && '728 x 200'}
            {size === 'square' && '300 x 250'}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AdBanner;