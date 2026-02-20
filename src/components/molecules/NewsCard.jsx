import React from 'react';
import { TrendingUp } from 'lucide-react';
import Card from '@/components/atoms/Card.jsx';

const NewsCard = ({ news }) => {
  return (
    <Card className="bg-white p-6 h-full hover:border-blue-300 transition-colors">
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <TrendingUp size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">{news.title}</h3>
          <p className="text-xs text-slate-400 font-medium">{news.date}</p>
        </div>
      </div>
      <p className="text-slate-600 text-sm leading-relaxed">{news.summary}</p>
    </Card>
  );
};

export default NewsCard;