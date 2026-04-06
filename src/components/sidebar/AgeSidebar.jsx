import React from 'react';
import { Compass, SlidersHorizontal, Waves, Star } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import ActivityCard from './ActivityCard';
import PullToRefresh from './PullToRefresh';

const ageGroups = [
  { label: 'All Ages', value: 0 },
  { label: 'Toddler (0 - 3)', value: 2 },
  { label: 'Kids (4 - 12)', value: 8 },
  { label: 'Teens (13 - 17)', value: 15 },
  { label: 'Young Adults (18 - 30)', value: 24 },
  { label: 'Adults (31 - 60)', value: 45 },
  { label: 'Seniors (60+)', value: 65 },
];

const categoryFilters = [
  { label: 'All', value: 'all', emoji: '✨' },
  { label: 'Adventure', value: 'adventure', emoji: '🧗' },
  { label: 'Nature', value: 'nature', emoji: '🌿' },
  { label: 'Food & Wine', value: 'food_wine', emoji: '🍷' },
  { label: 'Beach', value: 'beach', emoji: '🏖️' },
  { label: 'Family', value: 'family', emoji: '👨‍👩‍👧‍👦' },
  { label: 'Culture', value: 'culture', emoji: '🎭' },
  { label: 'Wellness', value: 'wellness', emoji: '🧘' },
  { label: 'Markets', value: 'market', emoji: '🛍️' },
];

const DAY_NAMES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function getTodayName() {
  return DAY_NAMES[new Date().getDay()];
}

export default function AgeSidebar({
  selectedAge,
  onAgeChange,
  selectedCategory,
  onCategoryChange,
  filteredActivities,
  selectedActivity,
  onSelectActivity,
  onRefresh,
}) {
  const todayName = getTodayName();

  // Split into today's specials and regular
  const todaySpecials = filteredActivities.filter(
    a => a.is_today_special && a.open_days?.includes(todayName)
  );
  const regularActivities = filteredActivities.filter(
    a => !a.is_today_special
  );

  return (
    <div className="h-full flex flex-col bg-card border-r border-border w-full">
      {/* Header */}
      <div className="p-5 border-b border-border safe-area-inset-top">
        <div className="flex items-center gap-2 mb-1">
          <Waves className="w-5 h-5 text-primary" />
          <h1 className="font-display text-xl font-bold text-foreground">Mornington Peninsula</h1>
        </div>
        <p className="text-xs text-muted-foreground">Discover amazing activities for every age</p>
      </div>

      {/* Age Filter */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Your Age Group</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ageGroups.map((group) => (
            <button
              key={group.value}
              onClick={() => onAgeChange(group.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all select-none ${
                selectedAge === group.value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-5 pt-4 pb-3 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <Compass className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">Category</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categoryFilters.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 select-none ${
                selectedCategory === cat.value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <span>{cat.emoji}</span> {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="px-5 py-2.5">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{filteredActivities.length}</span> activities found
          <span className="ml-1 text-[10px]"> pull down to refresh</span>
        </p>
      </div>

      {/* Pull-to-refresh activity list */}
      <PullToRefresh onRefresh={onRefresh}>
        <div className="space-y-2 px-4 pb-6">
          <AnimatePresence mode="popLayout">
            {/* Today's Specials section */}
            {todaySpecials.length > 0 && (
              <>
                <div className="flex items-center gap-2 pt-1 pb-0.5">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wide">On Today</span>
                </div>
                {todaySpecials.map((activity) => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    isSelected={selectedActivity?.id === activity.id}
                    onClick={() => onSelectActivity(activity)}
                    highlight
                  />
                ))}
                {regularActivities.length > 0 && (
                  <div className="pt-1 pb-0.5">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">All Activities</span>
                  </div>
                )}
              </>
            )}

            {/* Regular activities */}
            {regularActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                isSelected={selectedActivity?.id === activity.id}
                onClick={() => onSelectActivity(activity)}
              />
            ))}
          </AnimatePresence>

          {filteredActivities.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Compass className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm font-medium">No activities found</p>
              <p className="text-xs mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </PullToRefresh>
    </div>
  );
}