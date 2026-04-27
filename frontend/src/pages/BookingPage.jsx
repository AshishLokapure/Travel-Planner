import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, Loader2, AlertCircle, Users, Calendar, MapPin, Mail } from 'lucide-react';
import { createBooking, getBookingStatus } from '../services/api';
import DsaInfoCard from '../components/DsaInfoCard';

const CITIES = ['Pune', 'Mumbai', 'Nashik', 'Goa', 'Bengaluru', 'Hyderabad', 'Delhi', 'Jaipur', 'Kochi', 'Chennai'];

export default function BookingPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    source: 'Pune',
    destination: 'Goa',
    travelDate: '',
    passengers: 1,
  });

  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [queueStatus, setQueueStatus] = useState(null);
  const [error, setError] = useState(null);
  const [dsaInfo, setDsaInfo] = useState(null);

  const loadQueueStatus = async () => {
    try {
      const res = await getBookingStatus();
      setQueueStatus(res.data);
    } catch {}
  };

  useEffect(() => {
    loadQueueStatus();
    const interval = setInterval(loadQueueStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === 'passengers' ? parseInt(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.source === form.destination) {
      setError('Source and destination cannot be the same.');
      return;
    }
    if (!form.name.trim() || !form.email.trim() || !form.travelDate) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await createBooking(form);
      setConfirmation(res.data);
      setDsaInfo(res.data.dsaInfo);
      loadQueueStatus();
      setForm({ name: '', email: '', source: 'Pune', destination: 'Goa', travelDate: '', passengers: 1 });
    } catch (err) {
      setError('Booking failed. Make sure Spring Boot backend is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-teal-500/50 transition-colors placeholder-slate-600";
  const selectClass = "w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-teal-500/50 transition-colors";

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4" />
            Queue — FIFO Booking System
          </div>
          <h1 className="text-4xl font-black text-white mb-3">Book Your Trip</h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Booking requests are managed using a FIFO Queue — first submitted, first processed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Booking Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-white text-lg mb-2">Traveller Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Rahul Sharma"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Email
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="rahul@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    From
                  </label>
                  <select id="booking-source" name="source" value={form.source} onChange={handleChange} className={selectClass}>
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    To
                  </label>
                  <select id="booking-destination" name="destination" value={form.destination} onChange={handleChange} className={selectClass}>
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Travel Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    name="travelDate"
                    value={form.travelDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Passengers
                  </label>
                  <input
                    id="booking-passengers"
                    type="number"
                    name="passengers"
                    value={form.passengers}
                    onChange={handleChange}
                    min={1}
                    max={20}
                    className={inputClass}
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-3 p-3 rounded-xl bg-red-500/10 border border-red-500/30">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-300">{error}</p>
                </div>
              )}

              <button
                id="submit-booking-btn"
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r
                  from-indigo-500 to-blue-500 hover:from-indigo-400 hover:to-blue-400
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-200 flex items-center justify-center gap-2">
                {loading
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Queuing Booking...</>
                  : <><BookOpen className="w-4 h-4" /> Confirm Booking</>}
              </button>
            </form>

            {/* Confirmation */}
            {confirmation && (
              <div className="mt-5 animate-slide-up glass rounded-2xl p-5 border border-green-500/30 bg-green-500/5">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <h3 className="font-bold text-green-400 text-lg">Booking Confirmed!</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-white/5">
                    <p className="text-xs text-slate-400 mb-1">Booking ID</p>
                    <p className="text-sm font-bold text-white font-mono">{confirmation.bookingId}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5">
                    <p className="text-xs text-slate-400 mb-1">Queue Position</p>
                    <p className="text-2xl font-black text-indigo-400">#{confirmation.queuePosition}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 col-span-2">
                    <p className="text-xs text-slate-400 mb-1">Status</p>
                    <p className="text-sm font-bold text-yellow-400">{confirmation.status}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{confirmation.message}</p>
                  </div>
                </div>
                {dsaInfo && <DsaInfoCard dsaInfo={dsaInfo} />}
              </div>
            )}
          </div>

          {/* Queue Status Panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white">Live Queue Status</h3>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-slate-400">Live</span>
                </div>
              </div>

              {queueStatus ? (
                <>
                  <div className="text-center p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 mb-4">
                    <p className="text-4xl font-black text-indigo-400">{queueStatus.queueSize}</p>
                    <p className="text-sm text-slate-400">bookings in queue</p>
                  </div>

                  {queueStatus.bookings && queueStatus.bookings.length > 0 ? (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {queueStatus.bookings.map((booking, idx) => (
                        <div key={booking.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5">
                          <div className="w-6 h-6 rounded-full bg-indigo-500/30 flex items-center justify-center">
                            <span className="text-xs font-bold text-indigo-400">#{booking.queuePosition}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-white truncate">{booking.name || 'Unknown'}</p>
                            <p className="text-xs text-slate-500">{booking.source} → {booking.destination}</p>
                          </div>
                          <span className="text-xs text-yellow-400 font-medium">{booking.status}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 text-center py-4">No pending bookings</p>
                  )}
                </>
              ) : (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-6 h-6 text-teal-400 animate-spin" />
                </div>
              )}
            </div>

            {/* Queue concept */}
            <div className="glass rounded-2xl p-4">
              <h4 className="font-bold text-white text-sm mb-3">How Queue Works</h4>
              <div className="space-y-2">
                {[
                  { step: 'Enqueue', desc: 'New booking added to rear', icon: '➡️' },
                  { step: 'FIFO', desc: 'First In, First Out order', icon: '📋' },
                  { step: 'Dequeue', desc: 'Process from front first', icon: '✅' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
                    <span>{item.icon}</span>
                    <div>
                      <p className="text-xs font-bold text-white">{item.step}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                    <span className="ml-auto text-xs text-slate-600 font-mono">O(1)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
