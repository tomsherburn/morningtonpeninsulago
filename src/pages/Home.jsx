import React, { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import AgeSidebar from '../components/sidebar/AgeSidebar';
import ActivityMap from '../components/map/ActivityMap';
import ActivityDetailSheet from '../components/activity/ActivityDetailSheet';
import WeatherBanner from '../components/weather/WeatherBanner';
import { AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function Home() {
  const { user } = useAuth();
  const [selectedAge, setSelectedAge] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();
  const { activityId } = useParams();
  const queryClient = useQueryClient();

  const { data: activities = [], isLoading } = useQuery({
    queryKey: ['activities'],
    queryFn: () => base44.entities.Activity.list(),
  });

  const { data: trips = [] } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.TripPlan.filter({ created_by: user?.email }, '-created_date'),
  });

  const addToTripMutation = useMutation({
    mutationFn: ({ tripId, activityIds }) =>
      base44.entities.TripPlan.update(tripId, { activity_ids: activityIds }),
    onMutate: async ({ tripId, activityIds }) => {
      await queryClient.cancelQueries({ queryKey: ['trips'] });
      const previous = queryClient.getQueryData(['trips']);
      queryClient.setQueryData(['trips'], (old = []) =>
        old.map(t => t.id === tripId ? { ...t, activity_ids: activityIds } : t)
      );
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(['trips'], ctx.previous);
      toast.error('Failed to add to trip');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      toast.success('Added to trip!');
    },
  });

  const filteredActivities = useMemo(() => {
    const DAY_NAMES = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const todayName = DAY_NAMES[new Date().getDay()];
    const month = new Date().getMonth(); // 0-indexed
    // Southern hemisphere seasons
    const currentSeason = month >= 11 || month <= 1 ? 'summer'
      : month >= 2 && month <= 4 ? 'autumn'
      : month >= 5 && month <= 7 ? 'winter'
      : 'spring';

    return activities.filter((a) => {
      const ageMatch = selectedAge === 0 || (
        (a.min_age == null || selectedAge >= a.min_age) &&
        (a.max_age == null || selectedAge <= a.max_age)
      );
      const catMatch = selectedCategory === 'all' || a.category === selectedCategory;
      // Today's specials: only show if today is one of their days
      if (a.is_today_special) {
        return ageMatch && catMatch && (a.open_days?.includes(todayName) ?? false);
      }
      // Season filter: show if no seasons set or current season matches
      const seasonMatch = !a.seasons || a.seasons.length === 0 || a.seasons.includes(currentSeason);
      return ageMatch && catMatch && seasonMatch;
    });
  }, [activities, selectedAge, selectedCategory]);

  const selectedActivity = activityId
    ? activities.find(a => a.id === activityId) || null
    : null;

  const handleRefresh = async () => {
    await queryClient.invalidateQueries({ queryKey: ['activities'] });
  };

  const handleAddToTrip = (activity) => {
    if (trips.length === 0) {
      toast.error('Create a trip plan first in the Trip Planner tab');
      return;
    }
    const trip = trips[0];
    const existing = trip.activity_ids || [];
    if (existing.includes(activity.id)) {
      toast.info('Already in your latest trip');
      return;
    }
    addToTripMutation.mutate({ tripId: trip.id, activityIds: [...existing, activity.id] });
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Loading activities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-56px)] lg:h-screen flex flex-col overflow-hidden bg-background">
      <WeatherBanner />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar  desktop only */}
        <div className="hidden lg:flex w-[340px] flex-shrink-0 h-full">
          <AgeSidebar
            selectedAge={selectedAge}
            onAgeChange={setSelectedAge}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            filteredActivities={filteredActivities}
            selectedActivity={selectedActivity}
            onSelectActivity={(a) => navigate(`/Home/${a.id}`)}
            onRefresh={handleRefresh}
          />
        </div>
        {/* Map */}
        <div className="flex-1 p-3">
          <ActivityMap
            activities={filteredActivities}
            selectedActivity={selectedActivity}
          />
        </div>
      </div>

      <AnimatePresence>
        {selectedActivity && (
          <ActivityDetailSheet
            activity={selectedActivity}
            onClose={() => navigate('/Home')}
            onAddToTrip={handleAddToTrip}
          />
        )}
      </AnimatePresence>
    </div>
  );
}