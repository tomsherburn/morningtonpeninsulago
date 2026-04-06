import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, CalendarDays, MapPin, Clock, GripVertical, Waves, ChevronDown, ChevronUp, StickyNote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import WeatherBanner from '../components/weather/WeatherBanner';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const categoryEmoji = {
  adventure: '🧗', nature: '🌿', food_wine: '🍷', beach: '🏖️',
  family: '👨‍👩‍👧‍👦', culture: '🎭', wellness: '🧘', market: '🛍️',
};

function TripCard({ trip, activities, onDelete }) {
  const [open, setOpen] = useState(false);
  const tripActivities = (trip.activity_ids || [])
    .map(id => activities.find(a => a.id === id))
    .filter(Boolean);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-5 py-4 select-none hover:bg-muted/30 transition-colors"
      >
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <CalendarDays className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 text-left">
          <p className="font-semibold text-sm text-foreground">{trip.name}</p>
          <p className="text-xs text-muted-foreground">
            {trip.date ? new Date(trip.date).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' }) : 'No date set'}
            {' · '}{tripActivities.length} {tripActivities.length === 1 ? 'activity' : 'activities'}
          </p>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 space-y-2 border-t border-border pt-3">
              {trip.notes && (
                <div className="flex gap-2 text-xs text-muted-foreground bg-muted rounded-lg p-3 mb-3">
                  <StickyNote className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>{trip.notes}</span>
                </div>
              )}
              {tripActivities.length === 0 && (
                <p className="text-xs text-muted-foreground py-2">No activities added yet.</p>
              )}
              {tripActivities.map((a, i) => (
                <div key={a.id} className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-5 text-center font-medium">{i + 1}</span>
                  <div className="text-lg">{categoryEmoji[a.category] || '⭐'}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{a.name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5" />{a.location_name}
                      {a.duration && <><span className="mx-1">·</span><Clock className="w-2.5 h-2.5" />{a.duration}</>}
                    </p>
                  </div>
                </div>
              ))}
              <div className="pt-2 flex justify-end">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10 select-none gap-1.5">
                      <Trash2 className="w-3.5 h-3.5" /> Delete trip
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete "{trip.name}"?</AlertDialogTitle>
                      <AlertDialogDescription>This trip plan will be permanently removed.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="select-none">Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDelete(trip.id)} className="bg-destructive text-destructive-foreground select-none">Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function TripPlanner() {
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', date: '', notes: '' });
  const queryClient = useQueryClient();

  const { data: trips = [] } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.TripPlan.filter({ created_by: user?.email }, '-created_date'),
  });

  const { data: activities = [] } = useQuery({
    queryKey: ['activities'],
    queryFn: () => base44.entities.Activity.list(),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.TripPlan.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] });
      setShowForm(false);
      setForm({ name: '', date: '', notes: '' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.TripPlan.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['trips'] }),
  });

  return (
    <div className="min-h-screen bg-background pb-24 lg:pb-0 flex flex-col">
      <WeatherBanner />

      {/* Header */}
      <div className="px-5 pt-14 pb-5 lg:pt-6 border-b border-border bg-card">
        <div className="flex items-center gap-2 mb-1">
          <Waves className="w-5 h-5 text-primary" />
          <h1 className="font-display text-xl font-bold text-foreground">Trip Planner</h1>
        </div>
        <p className="text-xs text-muted-foreground">Plan your perfect day on the Peninsula</p>
      </div>

      <div className="flex-1 px-4 py-5 space-y-3 overflow-y-auto">
        {/* New trip form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="bg-card border border-primary/20 rounded-2xl p-5 shadow-sm mb-4"
            >
              <h3 className="font-semibold text-sm mb-4 text-foreground">New Trip</h3>
              <div className="space-y-3">
                <Input
                  placeholder="Trip name (e.g. Family Weekend)"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                />
                <Input
                  type="date"
                  value={form.date}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                />
                <Textarea
                  placeholder="Notes or reminders"
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  rows={2}
                  className="resize-none"
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline" className="flex-1 select-none"
                    onClick={() => setShowForm(false)}
                  >Cancel</Button>
                  <Button
                    className="flex-1 select-none"
                    disabled={!form.name}
                    onClick={() => createMutation.mutate({ ...form, activity_ids: [] })}
                  >
                    {createMutation.isPending ? 'Creating' : 'Create Trip'}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add trip button */}
        {!showForm && (
          <Button
            onClick={() => setShowForm(true)}
            className="w-full select-none gap-2 mb-2"
            variant="outline"
          >
            <Plus className="w-4 h-4" /> New Trip Plan
          </Button>
        )}

        {/* Trip list */}
        <AnimatePresence>
          {trips.map(trip => (
            <TripCard
              key={trip.id}
              trip={trip}
              activities={activities}
              onDelete={deleteMutation.mutate}
            />
          ))}
        </AnimatePresence>

        {trips.length === 0 && !showForm && (
          <div className="text-center py-16 text-muted-foreground">
            <CalendarDays className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="text-sm font-medium">No trips yet</p>
            <p className="text-xs mt-1">Create a plan and add activities from the Explore tab</p>
          </div>
        )}
      </div>
    </div>
  );
}