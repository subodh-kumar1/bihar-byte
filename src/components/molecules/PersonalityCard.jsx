import React from 'react';
import { Award } from 'lucide-react';
import Card from '@/components/atoms/Card.jsx';
import Badge from '@/components/atoms/Badge.jsx';

const PersonalityCard = ({ person }) => {
  return (
    <Card className="bg-gradient-to-br from-slate-50 to-white p-6 h-full border-l-4 border-l-amber-500">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
          <Award size={28} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">{person.name}</h3>
          <p className="text-blue-600 font-medium text-sm mb-3">{person.title}</p>
          <p className="text-slate-600 text-sm mb-3 leading-relaxed">{person.description}</p>
          <Badge variant="secondary" size="sm">{person.category}</Badge>
        </div>
      </div>
    </Card>
  );
};

export default PersonalityCard;