import React from 'react';
import { Star, MapPin, IndianRupee, Wifi, Dumbbell, UtensilsCrossed } from 'lucide-react';

const AMENITY_ICONS = {
  'Pool': '🏊',
  'Spa': '💆',
  'Gym': '🏋️',
  'Restaurant': '🍽️',
  'Free WiFi': '📶',
  'Bar': '🍸',
  'Beach Access': '🏖️',
  'Private Beach': '🏖️',
  'Sea View': '🌊',
  'Heritage': '🏛️',
  'Casino': '🎰',
  'Fine Dining': '🥂',
  'default': '✨',
};

export default function HotelCard({ hotel, rank }) {
  const ratingColor = hotel.rating >= 4.7
    ? 'text-yellow-400'
    : hotel.rating >= 4.0
    ? 'text-amber-400'
    : 'text-orange-400';

  const priceCategory = hotel.price < 2000
    ? { label: 'Budget', color: 'bg-green-500/20 text-green-400 border-green-500/30' }
    : hotel.price < 8000
    ? { label: 'Mid-Range', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' }
    : hotel.price < 15000
    ? { label: 'Luxury', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' }
    : { label: 'Ultra Luxury', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' };

  return (
    <div className="card-hover rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 backdrop-blur-sm">
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800">
        <img
          src={hotel.imageUrl}
          alt={hotel.name}
          className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        {/* Rank badge */}
        {rank && (
          <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
            <span className="text-xs font-bold text-white">#{rank}</span>
          </div>
        )}
        {/* Price badge */}
        <div className="absolute top-3 right-3">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${priceCategory.color}`}>
            {priceCategory.label}
          </span>
        </div>
      </div>

      <div className="p-4">
        {/* Hotel name */}
        <h3 className="font-bold text-white text-base mb-1 truncate">{hotel.name}</h3>

        {/* Rating + Location */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <Star className={`w-4 h-4 fill-current ${ratingColor}`} />
            <span className={`text-sm font-semibold ${ratingColor}`}>{hotel.rating}</span>
            <span className="text-xs text-slate-500">/ 5.0</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <MapPin className="w-3.5 h-3.5" />
            <span className="text-xs">{hotel.distanceFromCenter} km from center</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-3">
          <span className="text-2xl font-bold text-teal-400">₹{hotel.price?.toLocaleString('en-IN')}</span>
          <span className="text-xs text-slate-400">/ night</span>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-1.5">
          {hotel.amenities?.slice(0, 4).map((amenity, idx) => (
            <span key={idx} className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full
              bg-white/5 border border-white/10 text-slate-400">
              <span>{AMENITY_ICONS[amenity] || AMENITY_ICONS['default']}</span>
              {amenity}
            </span>
          ))}
          {hotel.amenities?.length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-500">
              +{hotel.amenities.length - 4} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
