import React from 'react';
import { Link } from 'react-router-dom';
import { Ad } from '../services/adService';
import { Fuel, Gauge, Calendar, ChevronRight, Scale } from 'lucide-react';
import { motion } from 'motion/react';

interface CarCardProps {
  ad: Ad;
}

const CarCard: React.FC<CarCardProps> = ({ ad }) => {
  // Use a fallback car image if no images are provided
  const mainImage = ad.images && ad.images.length > 0 
    ? ad.images[0] 
    : `https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800`;

  const addToCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    const currentCompare = JSON.parse(localStorage.getItem('compareVehicles') || '[]');
    if (!currentCompare.includes(ad.id)) {
      if (currentCompare.length >= 2) {
        currentCompare.shift(); // Keep only 2
      }
      currentCompare.push(ad.id);
      localStorage.setItem('compareVehicles', JSON.stringify(currentCompare));
      alert('Véhicule ajouté au comparateur !');
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="group overflow-hidden rounded-sm border border-border bg-bg-card shadow-sm transition-all hover:border-brand/40"
    >
      <Link to={`/ad/${ad.id}`} className="block">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={mainImage}
            alt={`${ad.brand} ${ad.model}`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover grayscale-[0.2] transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="absolute top-3 right-3 rounded-sm bg-bg-main/90 border border-border px-3 py-1 text-sm font-light tracking-tight text-text-primary backdrop-blur">
            {ad.price.toLocaleString('fr-FR')} €
          </div>
          <button
            onClick={addToCompare}
            className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-bg-main/90 text-text-secondary shadow-sm backdrop-blur hover:bg-brand hover:text-bg-main"
            title="Ajouter au comparateur"
          >
            <Scale className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <div className="mb-2 text-[10px] font-bold tracking-[2px] text-brand uppercase">
            {ad.brand}
          </div>
          <h3 className="mb-4 text-base font-light tracking-tight text-text-primary line-clamp-1">
            {ad.model} <span className="text-text-secondary opacity-50">{ad.year}</span>
          </h3>

          <div className="grid grid-cols-2 gap-y-3 gap-x-4 border-t border-border pt-4 text-[10px] tracking-wider text-text-secondary uppercase">
            <div className="flex items-center gap-2">
              <Gauge className="h-3 w-3 opacity-40" />
              <span>{(ad.mileage || 0).toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="h-3 w-3 opacity-40" />
              <span>{ad.fuelType}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3 opacity-40" />
              <span>{ad.year}</span>
            </div>
            <div className="flex items-center justify-end font-bold text-brand hover:text-text-primary transition-colors">
              Détails
              <ChevronRight className="h-3 w-3 ml-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CarCard;
