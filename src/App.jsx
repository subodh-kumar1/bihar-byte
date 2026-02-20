import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from '@/pages/HomePage.jsx';
import CultureHistoryHub from '@/pages/CultureHistoryHub.jsx';
import TourismGuide from '@/pages/TourismGuide.jsx';
import AgricultureFarming from '@/pages/AgricultureFarming.jsx';
import LocalOpportunities from '@/pages/LocalOpportunities.jsx';

function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/culture-history" element={<CultureHistoryHub />} />
            <Route path="/tourism" element={<TourismGuide />} />
            <Route path="/agriculture" element={<AgricultureFarming />} />
            <Route path="/opportunities" element={<LocalOpportunities />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Router>
  );
}

export default App;