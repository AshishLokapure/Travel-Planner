import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import RoutePlannerPage from './pages/RoutePlannerPage';
import DestinationExplorerPage from './pages/DestinationExplorerPage';
import HotelsPage from './pages/HotelsPage';
import BookingPage from './pages/BookingPage';
import DsaOverviewPage from './pages/DsaOverviewPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/routes" element={<RoutePlannerPage />} />
            <Route path="/destinations" element={<DestinationExplorerPage />} />
            <Route path="/hotels" element={<HotelsPage />} />
            <Route path="/bookings" element={<BookingPage />} />
            <Route path="/dsa" element={<DsaOverviewPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
