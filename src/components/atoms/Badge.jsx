import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/helpers';

const Badge = ({ 
  children, 
  variant = 'default', 
  size = 'md',
  onClose,
  className 
}) => {
  const variants = {
    default: "bg-slate-100 text-slate-800 border border-slate-200",
    primary: "bg-blue-100 text-blue-800 border border-blue-200",
    secondary: "bg-amber-100 text-amber-800 border border-amber-200",
    success: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    danger: "bg-red-100 text-red-800 border border-red-200",
    outline: "bg-transparent border border-slate-300 text-slate-600",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  };

  return (
    <span className={cn(
      "inline-flex items-center rounded-full font-medium transition-colors", 
      variants[variant], 
      sizes[size],
      className
    )}>
      {children}
      {onClose && (
        <button 
          onClick={onClose}
          className="ml-1.5 hover:bg-black/10 rounded-full p-0.5 transition-colors"
          aria-label="Remove"
        >
          <X size={12} />
        </button>
      )}
    </span>
  );
};

export default Badge;