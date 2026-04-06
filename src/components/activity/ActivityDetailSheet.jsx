import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, Globe, Phone, ChevronLeft, ChevronRight, Plus, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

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

const DAY_ORDER = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DAY_LABELS = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };

function isOpenNow(activity) {
  if (!activity.open_time || !activity.close_time) return null;
  const now = new Date();
  const dayKey = ['sun','mon','tue','wed','thu','fri','sat'][now.getDay()];
  if (activity.open_days && !activity.open_days.includes(dayKey)) return false;
  const [oh, om] = activity.open_time.split(':').map(Number);
  const [ch, cm] = activity.close_time.split(':').map(Number);
  const mins = now.getHours() * 60 + now.getMinutes();
  return mins >= oh * 60 + om && mins < ch * 60 + cm;
}

// Fallback photos per category
const FALLBACK_PHOTOS = {
  adventure: ['https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800', 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800'],
  nature: ['https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'],
  food_wine: ['https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800'],
  beach: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800'],
  family: ['https://images.unsplash.com/photo-1484820540004-14229fe36ca4?w=800', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800'],
  culture: ['https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800', 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800'],
  wellness: ['https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800', 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=800'],
};

export default function ActivityDetailSheet({ activity, onClose, onAddToTrip }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const cat = categoryConfig[activity.category] || { emoji: '⭐', label: 'Other', color: 'bg-gray-100 text-gray-700' };
  const openStatus = isOpenNow(activity);

  const allPhotos = [
    ...(activity.image_url ? [activity.image_url] : []),
    ...(activity.photos || []),
    ...(FALLBACK_PHOTOS[activity.category] || []),
  ].slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] flex items-end lg:items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        onClick={e => e.stopPropagation()}
        className="bg-card w-full max-w-lg rounded-t-3xl lg:rounded-2xl overflow-hidden max-h-[92vh] flex flex-col shadow-2xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {/* Photo gallery */}
        {/* <div className="relative h-56 bg-muted flex-shrink-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={photoIndex}
              src={allPhotos[photoIndex]}
              alt={activity.name}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence> */}

          {/* Nav arrows */}
          {/* {allPhotos.length > 1 && (
            <>
              <button
                onClick={() => setPhotoIndex(i => (i - 1 + allPhotos.length) % allPhotos.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white select-none"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPhotoIndex(i => (i + 1) % allPhotos.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white select-none"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              {/* Dots */}
              {/* <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {allPhotos.map((_, i) => (
                  <button key={i} onClick={() => setPhotoIndex(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all select-none ${i === photoIndex ? 'bg-white w-4' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </>
          )} } */}

          {/* Close */}
          {/* <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white select-none"
          >
            <X className="w-4 h-4" />
          </button> */}

          {/* Open/closed badge */}
          {/* {openStatus !== null && (
            <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold select-none ${
              openStatus ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
            }`}>
              {openStatus ? '●Open Now' : '●Closed'}
            </div>
          )}
        </div> */}

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 px-5 py-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h2 className="text-xl font-bold text-foreground leading-tight">{activity.name}</h2>
              {activity.location_name && (
                <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <MapPin className="w-3.5 h-3.5" /> {activity.location_name}
                </p>
              )}
            </div>
            <Badge className={`${cat.color} text-xs flex-shrink-0`}>{cat.emoji} {cat.label}</Badge>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{activity.description}</p>

          {/* Hours */}
          {(activity.open_time || activity.open_days) && (
            <div className="bg-muted rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">Opening Hours</span>
                {openStatus !== null && (
                  <span className={`ml-auto text-xs font-bold ${openStatus ? 'text-green-600' : 'text-red-500'}`}>
                    {openStatus ? 'Open Now' : 'Closed Now'}
                  </span>
                )}
              </div>
              {activity.open_time && activity.close_time && (
                <p className="text-sm text-foreground mb-2">{activity.open_time}  {activity.close_time}</p>
              )}
              {activity.open_days && activity.open_days.length > 0 && (
                <div className="flex gap-1 flex-wrap">
                  {DAY_ORDER.map(day => (
                    <span key={day} className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                      activity.open_days.includes(day)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-border text-muted-foreground'
                    }`}>
                      {DAY_LABELS[day]}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Info row */}
          <div className="flex flex-wrap gap-3 mb-4 text-sm">
            {activity.duration && (
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="w-4 h-4" /> {activity.duration}
              </div>
            )}
            {activity.price_range && (
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <span className="font-bold text-foreground">{priceLabels[activity.price_range]}</span>
                {activity.price_range === 'free' ? 'Free entry' : activity.price_range === 'budget' ? 'Budget friendly' : activity.price_range === 'moderate' ? 'Moderate cost' : 'Premium experience'}
              </div>
            )}
          </div>

          {/* Contact */}
          {(activity.website || activity.phone) && (
            <div className="flex flex-wrap gap-3 mb-4">
              {activity.website && (
                <a href={activity.website} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-primary hover:underline">
                  <Globe className="w-4 h-4" /> Website
                </a>
              )}
              {activity.phone && (
                <a href={`tel:${activity.phone}`}
                  className="flex items-center gap-1.5 text-sm text-primary hover:underline">
                  <Phone className="w-4 h-4" /> {activity.phone}
                </a>
              )}
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="px-5 py-4 border-t border-border flex-shrink-0">
          <Button
            onClick={() => onAddToTrip(activity)}
            className="w-full bg-primary text-primary-foreground select-none gap-2"
          >
            <Plus className="w-4 h-4" /> Add to Trip Plan
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}