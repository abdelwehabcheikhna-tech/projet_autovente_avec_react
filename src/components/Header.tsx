import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Search, PlusCircle, Scale, User, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';

const Header: React.FC = () => {
  const { user, signIn, logOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-sm font-bold tracking-[4px] text-brand uppercase">
          <Car className="h-6 w-6" />
          <span>AutoVente</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className="flex items-center gap-1.5 text-[10px] font-medium tracking-widest text-text-secondary uppercase transition-colors hover:text-text-primary">
            <Search className="h-3.5 w-3.5" />
            Rechercher
          </Link>
          <Link to="/compare" className="flex items-center gap-1.5 text-[10px] font-medium tracking-widest text-text-secondary uppercase transition-colors hover:text-text-primary">
            <Scale className="h-3.5 w-3.5" />
            Comparer
          </Link>
          <Link to="/sell" className="flex items-center gap-1.5 text-[10px] font-medium tracking-widest text-text-secondary uppercase transition-colors hover:text-text-primary">
            <PlusCircle className="h-3.5 w-3.5" />
            Vendre
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden flex-col text-right md:flex">
                <span className="text-[10px] font-bold tracking-wider text-text-primary uppercase">{user.displayName}</span>
                <span className="text-[10px] tracking-wide text-text-secondary">{user.email}</span>
              </div>
              <button
                onClick={logOut}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-text-secondary transition-all hover:bg-bg-main hover:text-text-primary"
                title="Déconnexion"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={signIn}
              className="flex items-center gap-2 rounded-sm border border-brand bg-transparent px-4 py-2 text-[10px] font-bold tracking-widest text-brand uppercase transition-all hover:bg-brand hover:text-bg-main"
            >
              <LogIn className="h-3.5 w-3.5" />
              Connexion
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
