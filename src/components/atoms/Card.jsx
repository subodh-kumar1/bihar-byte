import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

const Card = ({ 
  children, 
  className, 
  hoverEffect = true, 
  header,
  footer,
  image,
  ...props 
}) => {
  return (
    <motion.div
      className={cn(
        "bg-white rounded-xl border border-slate-200 overflow-hidden",
        "shadow-lg transition-all duration-300 ease-out",
        hoverEffect && "hover:shadow-2xl hover:-translate-y-1",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {image && (
        <div className="relative w-full h-48 overflow-hidden">
          <img src={image} alt="Card header" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
        </div>
      )}
      
      {header && (
        <div className="px-6 py-4 border-b border-slate-100">
          {header}
        </div>
      )}
      
      <div className="p-6">
        {children}
      </div>

      {footer && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
          {footer}
        </div>
      )}
    </motion.div>
  );
};

export default Card;