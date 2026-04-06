import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Home from '../../pages/Home';
import Explore from '../../pages/Explore';
import TripPlanner from '../../pages/TripPlanner';
import Profile from '../../pages/Profile';

function getTabKey(pathname) {
  if (pathname.startsWith('/Home')) return '/Home';
  if (pathname.startsWith('/Explore')) return '/Explore';
  if (pathname.startsWith('/Trips')) return '/Trips';
  if (pathname.startsWith('/Profile')) return '/Profile';
  return pathname;
}

export default function TabRoutes() {
  const { pathname } = useLocation();
  const tabKey = getTabKey(pathname);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={tabKey}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15, ease: 'easeInOut' }}
        className="absolute inset-0 flex flex-col z-0"
      >
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/Home/:activityId" element={<Home />} />
          <Route path="/Explore" element={<Explore />} />
          <Route path="/Explore/:activityId" element={<Explore />} />
          <Route path="/Trips" element={<TripPlanner />} />
          <Route path="/Profile" element={<Profile />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}