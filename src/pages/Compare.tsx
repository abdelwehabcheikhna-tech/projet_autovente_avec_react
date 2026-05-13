import React, { useEffect, useState } from 'react';
import { adService, Ad } from '../services/adService';
import { Scale, X, ArrowLeft, Fuel, Gauge, Calendar, ShieldCheck, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const Compare: React.FC = () => {
  const [vehicles, setVehicles] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompare();
  }, []);

  const loadCompare = async () => {
    setLoading(true);
    const ids = JSON.parse(localStorage.getItem('compareVehicles') || '[]');
    if (ids.length > 0) {
      const data = await Promise.all(ids.map((id: string) => adService.getAd(id)));
      setVehicles(data.filter((v): v is Ad => v !== null));
    }
    setLoading(false);
  };

  const removeVehicle = (id: string) => {
    const current = JSON.parse(localStorage.getItem('compareVehicles') || '[]');
    const next = current.filter((vId: string) => vId !== id);
    localStorage.setItem('compareVehicles', JSON.stringify(next));
    setVehicles(prev => prev.filter(v => v.id !== id));
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-light tracking-tight text-text-primary">Comparative Portfolio</h1>
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase hover:text-brand">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Listings
        </Link>
      </div>

      {vehicles.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20 rounded-sm border border-border bg-bg-card/50">
          <Scale className="h-8 w-8 text-text-secondary opacity-20" />
          <p className="text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">No assets selected for comparison</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-border bg-bg-card shadow-2xl lg:grid-cols-[1.5fr_repeat(2,2fr)]">
          {/* Attributes labels */}
          <div className="hidden flex-col bg-bg-main lg:flex">
            <div className="h-64 border-b border-border p-6"></div>
            <div className="border-b border-border p-6 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">Market Value</div>
            <div className="border-b border-border p-6 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">Production Year</div>
            <div className="border-b border-border p-6 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">Asset Mileage</div>
            <div className="border-b border-border p-6 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">Propulsion Type</div>
            <div className="p-6 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">Listed Agent</div>
          </div>

          {vehicles.map(v => (
            <div key={v.id} className="relative border-r border-border last:border-r-0">
              <button 
                onClick={() => removeVehicle(v.id!)}
                className="absolute top-4 right-4 z-10 rounded-sm bg-red-900/10 border border-red-900/20 p-2 text-red-500 hover:bg-red-900 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              
              <div className="flex flex-col">
                {/* Header Info */}
                <div className="flex h-64 flex-col gap-4 border-b border-border p-6">
                  <img 
                    src={v.images?.[0] || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800'} 
                    alt={v.title}
                    referrerPolicy="no-referrer"
                    className="h-32 w-full rounded-sm object-cover grayscale-[0.2]"
                  />
                  <div>
                    <div className="text-[10px] font-bold tracking-[2px] text-brand uppercase">{v.brand}</div>
                    <div className="text-sm font-light text-text-primary">{v.model}</div>
                    <Link to={`/ad/${v.id}`} className="text-[10px] text-text-secondary hover:text-brand transition-colors uppercase mt-1 inline-block">View Full Spec</Link>
                  </div>
                </div>

                {/* Attribute values */}
                <div className="flex flex-col lg:contents text-[11px]">
                  <div className="flex justify-between border-b border-border p-6 lg:block">
                    <span className="font-bold lg:hidden text-text-secondary uppercase tracking-widest text-[9px]">Market Value:</span>
                    <span className="text-base font-light text-brand">{v.price.toLocaleString()} €</span>
                  </div>
                  <div className="flex justify-between border-b border-border p-6 lg:block">
                    <span className="font-bold lg:hidden text-text-secondary uppercase tracking-widest text-[9px]">Production Year:</span>
                    <span className="font-light text-text-primary">Series {v.year}</span>
                  </div>
                  <div className="flex justify-between border-b border-border p-6 lg:block">
                    <span className="font-bold lg:hidden text-text-secondary uppercase tracking-widest text-[9px]">Asset Mileage:</span>
                    <span className="font-light text-text-primary">{(v.mileage || 0).toLocaleString()} km</span>
                  </div>
                  <div className="flex justify-between border-b border-border p-6 lg:block">
                    <span className="font-bold lg:hidden text-text-secondary uppercase tracking-widest text-[9px]">Propulsion Type:</span>
                    <span className="inline-flex items-center gap-1 rounded-sm border border-brand/20 bg-brand/5 px-3 py-1 text-[9px] font-bold tracking-widest text-brand uppercase">
                      <Fuel className="h-2.5 w-2.5" />
                      {v.fuelType}
                    </span>
                  </div>
                  <div className="flex justify-between p-6 lg:block">
                    <span className="font-bold lg:hidden text-text-secondary uppercase tracking-widest text-[9px]">Listed Agent:</span>
                    <span className="font-light italic text-text-secondary">{v.sellerName}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {vehicles.length === 1 && (
            <div className="flex items-center justify-center border-t border-border bg-bg-main/50 p-20 lg:border-t-0">
               <Link to="/" className="flex h-12 w-12 items-center justify-center rounded-sm border border-dashed border-border text-text-secondary transition-all hover:border-brand hover:text-brand">
                 <Scale className="h-6 w-6" />
               </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Compare;
