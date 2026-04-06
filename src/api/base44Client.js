import activitiesData from '@/data/activities.json';

const TRIPS_KEY = 'mp_trip_plans';

const loadTrips = () => JSON.parse(localStorage.getItem(TRIPS_KEY) || '[]');
const saveTrips = (trips) => localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));

export const base44 = {
  entities: {
    Activity: {
      list: () => Promise.resolve(activitiesData),
    },
    TripPlan: {
      filter: (_filters, _sort) => {
        const trips = loadTrips();
        return Promise.resolve([...trips].reverse()); // newest first
      },
      create: (data) => {
        const trips = loadTrips();
        const newTrip = { ...data, id: crypto.randomUUID(), created_date: new Date().toISOString() };
        saveTrips([...trips, newTrip]);
        return Promise.resolve(newTrip);
      },
      update: (id, updates) => {
        const trips = loadTrips().map(t => t.id === id ? { ...t, ...updates } : t);
        saveTrips(trips);
        return Promise.resolve(trips.find(t => t.id === id));
      },
      delete: (id) => {
        saveTrips(loadTrips().filter(t => t.id !== id));
        return Promise.resolve();
      },
    },
  },
};
