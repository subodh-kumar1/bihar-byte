import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import Card from '@/components/atoms/Card.jsx';

const AttractionCard = ({ attraction }) => {
  return (
    <Card className="h-full flex flex-col p-0" hoverEffect={true}>
      <div className="relative h-64 overflow-hidden">
        <img 
          src={attraction.image} 
          alt={attraction.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-bold text-white mb-1">{attraction.title}</h3>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <p className="text-slate-600 mb-6 leading-relaxed flex-grow">{attraction.description}</p>
        <div className="flex items-center justify-between text-sm pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-blue-600 font-medium">
            <MapPin size={16} />
            <span>{attraction.location}</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-600 font-medium">
            <Calendar size={16} />
            <span>{attraction.bestTime}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AttractionCard;