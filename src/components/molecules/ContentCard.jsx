import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Card from '@/components/atoms/Card.jsx';

const ContentCard = ({ title, description, image, link, icon: Icon, color }) => {
  return (
    <Card className="h-full flex flex-col p-0" hoverEffect={true}>
      <Link to={link} className="block flex-grow group">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-60`}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            {Icon && <Icon size={48} className="text-white drop-shadow-lg" />}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-blue-600 transition-colors">{title}</h3>
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{description}</p>
          <div className="flex items-center text-blue-600 font-semibold text-sm">
            Learn More <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </Card>
  );
};

export default ContentCard;