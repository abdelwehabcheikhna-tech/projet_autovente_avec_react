import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { adService, Ad } from '../services/adService';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowLeft, 
  Car, 
  Fuel, 
  Gauge, 
  Calendar, 
  User, 
  Trash2, 
  ShieldCheck,
  Scale,
  MessageCircle,
  Share2
} from 'lucide-react';
import { motion } from 'motion/react';

const AdDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [ad, setAd] = useState<Ad | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) loadAd(id);
  }, [id]);

  const loadAd = async (adId: string) => {
    setLoading(true);
    const data = await adService.getAd(adId);
    setAd(data);
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!ad?.id) return;
    if (window.confirm('Voulez-vous vraiment supprimer cette annonce ?')) {
      await adService.deleteAd(ad.id);
      navigate('/');
    }
  };

  const addToCompare = () => {
    if (!ad?.id) return;
    const currentCompare = JSON.parse(localStorage.getItem('compareVehicles') || '[]');
    if (!currentCompare.includes(ad.id)) {
      if (currentCompare.length >= 2) currentCompare.shift();
      currentCompare.push(ad.id);
      localStorage.setItem('compareVehicles', JSON.stringify(currentCompare));
      navigate('/compare');
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!ad) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <p className="text-xl font-semibold">Annonce introuvable</p>
        <Link to="/" className="text-blue-600 font-medium hover:underline">Retour à l'accueil</Link>
      </div>
    );
  }

  const isOwner = user?.uid === ad.sellerId;
  const isModerator = profile?.role === 'moderator';
  const mainImage = ad.images?.[0] || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800';

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase hover:text-brand">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Inventory
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Gallery & Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="overflow-hidden rounded-sm border border-border bg-bg-card shadow-2xl shadow-black/50">
            <img 
              src={mainImage} 
              alt={ad.title} 
              referrerPolicy="no-referrer"
              className="h-[450px] w-full object-cover grayscale-[0.1]"
            />
          </div>

          <div className="rounded-sm border border-border bg-bg-card p-10">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[3px] text-brand uppercase">{ad.brand} {ad.model}</span>
              <div className="pill text-[8px] font-bold tracking-widest bg-border px-3 py-1 border border-border rounded-full text-brand uppercase">Verified Asset</div>
            </div>
            <h1 className="mb-8 text-4xl font-light tracking-tight text-text-primary">{ad.title}</h1>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="flex flex-col items-center gap-3 rounded-sm border border-border bg-bg-main p-6 text-center">
                <Calendar className="h-5 w-5 text-brand opacity-60" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-wider text-text-secondary uppercase">Year</span>
                  <span className="text-sm font-light">{ad.year}</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 rounded-sm border border-border bg-bg-main p-6 text-center">
                <Gauge className="h-5 w-5 text-brand opacity-60" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-wider text-text-secondary uppercase">Mileage</span>
                  <span className="text-sm font-light">{(ad.mileage || 0).toLocaleString()} km</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 rounded-sm border border-border bg-bg-main p-6 text-center">
                <Fuel className="h-5 w-5 text-brand opacity-60" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-wider text-text-secondary uppercase">Engine</span>
                  <span className="text-sm font-light">{ad.fuelType}</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 rounded-sm border border-border bg-bg-main p-6 text-center">
                <ShieldCheck className="h-5 w-5 text-brand opacity-60" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-wider text-text-secondary uppercase">Status</span>
                  <span className="text-sm font-light">Active</span>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="mb-6 text-[10px] font-bold tracking-[3px] text-text-secondary uppercase">Specifications & Description</h2>
              <p className="whitespace-pre-line leading-relaxed text-text-primary/70 font-light">
                {ad.description}
              </p>
            </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-6">
          <div className="rounded-sm border border-border bg-bg-card p-8 shadow-sm">
            <div className="mb-8 text-center">
              <div className="text-[10px] font-bold tracking-[2px] text-text-secondary uppercase mb-2">Market Valuation</div>
              <div className="text-4xl font-light text-text-primary">{ad.price.toLocaleString()} €</div>
              <div className="mt-2 text-[10px] text-text-secondary tracking-wide">Excl. administrative fees</div>
            </div>

            <div className="space-y-4">
              <button className="flex w-full items-center justify-center gap-2 rounded-sm bg-brand py-4 text-[10px] font-bold tracking-[2px] text-bg-main uppercase transition-all hover:bg-text-primary">
                <MessageCircle className="h-4 w-4" />
                Initiate Contact
              </button>
              <button 
                onClick={addToCompare}
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-border py-4 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase transition-all hover:border-brand hover:text-text-primary"
              >
                <Scale className="h-4 w-4 opacity-50" />
                Comparative Analysis
              </button>
            </div>
          </div>

          <div className="rounded-sm border border-border bg-bg-card p-6">
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-bg-main border border-border text-brand">
                <User className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[1.5px] text-text-primary uppercase">{ad.sellerName}</div>
                <div className="text-[10px] tracking-wide text-text-secondary">Licensed Member</div>
              </div>
            </div>
          </div>

          {(isOwner || isModerator) && (
            <div className="rounded-sm border border-red-900/20 bg-red-900/5 p-6">
              <h3 className="mb-4 text-[10px] font-bold tracking-[2px] text-red-500 uppercase">Executive Controls</h3>
              <div className="space-y-3">
                <button
                  onClick={handleDelete}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-red-950/50 border border-red-900 py-3 text-[10px] font-bold tracking-[2px] text-red-500 uppercase transition-all hover:bg-red-900 hover:text-white"
                >
                  <Trash2 className="h-4 w-4" />
                  Terminate Listing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdDetails;
