import React from 'react';
import { MapPin, Clock, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

const categoryConfig = {
  adventure: { emoji: '🧗', label: 'Adventure', color: 'bg-blue-100 text-blue-700' },
  nature: { emoji: '🌿', label: 'Nature', color: 'bg-green-100 text-green-700' },
  food_wine: { emoji: '🍷', label: 'Food & Wine', color: 'bg-purple-100 text-purple-700' },
  beach: { emoji: '🏖️', label: 'Beach', color: 'bg-amber-100 text-amber-700' },
  family: { emoji: '👨‍👩‍👧‍👦', label: 'Family', color: 'bg-pink-100 text-pink-700' },
  culture: { emoji: '🎭', label: 'Culture', color: 'bg-indigo-100 text-indigo-700' },
  wellness: { emoji: '🧘', label: 'Wellness', color: 'bg-teal-100 text-teal-700' },
  market: { emoji: '🛍️', label: 'Market', color: 'bg-orange-100 text-orange-700' },
};

const priceLabels = { free: 'Free', budget: '$', moderate: '$$', premium: '$$$' };

export default function ActivityCard({ activity, isSelected, onClick, highlight }) {
  const cat = categoryConfig[activity.category] || { emoji: '⭐', label: 'Other', color: 'bg-gray-100 text-gray-700' };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
      className={`cursor-pointer rounded-xl p-4 transition-all duration-200 border card-interactive ${
        isSelected
          ? 'border-primary bg-primary/5 shadow-md ring-1 ring-primary/20'
          : highlight
          ? 'border-amber-300 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-700 hover:shadow-md'
          : 'border-border bg-card hover:shadow-md hover:border-primary/30'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="text-2xl mt-0.5">{cat.emoji}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-foreground leading-tight">{activity.name}</h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{activity.description}</p>

          <div className="flex flex-wrap items-center gap-2 mt-2">
            <Badge variant="secondary" className={`text-[10px] px-2 py-0.5 ${cat.color}`}>
              {cat.label}
            </Badge>
            {activity.price_range && (
              <Badge variant="outline" className="text-[10px] px-2 py-0.5">
                {priceLabels[activity.price_range]}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-3 mt-2 text-[11px] text-muted-foreground">
            {activity.location_name && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {activity.location_name}
              </span>
            )}
            {activity.duration && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {activity.duration}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}