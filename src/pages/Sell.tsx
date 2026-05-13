import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adService } from '../services/adService';
import { Camera, Car, Send, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

const Sell: React.FC = () => {
  const { user, profile, signIn } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    model: '',
    year: 2024,
    price: 0,
    mileage: 0,
    fuelType: 'Petrol',
    description: '',
    imageUrl: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'price' || name === 'mileage' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    setError('');
    
    try {
      const adId = await adService.createAd({
        title: formData.title,
        brand: formData.brand,
        model: formData.model,
        year: formData.year,
        price: formData.price,
        mileage: formData.mileage,
        fuelType: formData.fuelType,
        description: formData.description,
        images: formData.imageUrl ? [formData.imageUrl] : [],
        sellerId: user.uid,
        sellerName: user.displayName || 'Anonyme',
      });
      
      if (adId) {
        navigate(`/ad/${adId}`);
      }
    } catch (err: any) {
      setError("Erreur lors de la création de l'annonce. Vérifiez vos permissions.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center space-y-6 text-center">
        <div className="rounded-full bg-blue-50 p-6 text-blue-600">
          <Car className="h-16 w-16" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Vendez votre véhicule</h2>
          <p className="max-w-md text-slate-500">Connectez-vous pour commencer à publier vos annonces et toucher des milliers de passionnés.</p>
        </div>
        <button
          onClick={signIn}
          className="rounded-xl bg-blue-600 px-8 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-95"
        >
          Se connecter maintenant
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-tight text-text-primary">New Listing Authorization</h1>
        <div className="mt-1 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">
          Enter asset specifications for market publication
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 rounded-sm border border-border bg-bg-card p-10 shadow-sm">
        {error && (
          <div className="flex items-center gap-2 rounded-sm border border-red-900/30 bg-red-900/10 p-4 text-[10px] font-bold tracking-[1.5px] text-red-500 uppercase">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Asset Title</label>
            <input
              required
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Ex: PORSCHE 911 GT3 - 2024"
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary placeholder:text-text-secondary/30 focus:border-brand focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Manufacturer</label>
            <input
              required
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="Ex: PORSCHE"
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Model Variant</label>
            <input
              required
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="Ex: 911 GT3"
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Production Year</label>
            <input
              required
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="1900"
              max="2027"
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Base Price (€)</label>
            <input
              required
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Odometer (km)</label>
            <input
              required
              type="number"
              name="mileage"
              value={formData.mileage}
              onChange={handleChange}
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Propulsion</label>
            <select
              name="fuelType"
              value={formData.fuelType}
              onChange={handleChange}
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
            >
              <option value="Petrol">PETROL</option>
              <option value="Diesel">DIESEL</option>
              <option value="Electric">ELECTRIC</option>
              <option value="Hybrid">HYBRID</option>
            </select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Asset Visual Representation (URL)</label>
            <div className="relative">
              <Camera className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-secondary" />
              <input
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="HTTPS://IMAGES.UNSPLASH.COM/..."
                className="w-full rounded-sm border border-border bg-bg-main py-3 pr-4 pl-10 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Technical Description</label>
            <textarea
              required
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="DETAILED SPECS, MAINTENANCE RECORDS, CONDITION REPORT..."
              className="w-full rounded-sm border border-border bg-bg-main px-4 py-3 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
            />
          </div>
        </div>

        <button
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-sm bg-brand py-4 text-[10px] font-bold tracking-[3px] text-bg-main uppercase transition-all hover:bg-text-primary disabled:opacity-50"
        >
          {loading ? (
            <div className="h-4 w-4 animate-spin rounded-sm border-2 border-bg-main border-t-transparent" />
          ) : (
            <>
              <Send className="h-4 w-4" />
              Certify & Publish Listing
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default Sell;
