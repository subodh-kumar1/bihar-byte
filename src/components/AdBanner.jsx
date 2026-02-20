import React from 'react';
import { motion } from 'framer-motion';

const AdBanner = ({ size = 'banner', className = '' }) => {
  const sizeClasses = {
    banner: 'h-24 md:h-32',
    sidebar: 'h-64 md:h-96',
    inline: 'h-40 md:h-48',
    square: 'h-64 w-64',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`w-full ${sizeClasses[size]} bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center ${className}`}
    >
      <div className="text-center px-4">
        <p className="text-gray-500 font-semibold text-sm md:text-base">Advertisement Space</p>
        <p className="text-gray-400 text-xs mt-1">
          {size === 'banner' && '728 x 90'}
          {size === 'sidebar' && '300 x 600'}
          {size === 'inline' && '728 x 200'}
          {size === 'square' && '300 x 250'}
        </p>
      </div>
    </motion.div>
  );
};

export default AdBanner;