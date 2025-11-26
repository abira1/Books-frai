import { motion, AnimatePresence } from 'framer-motion';
import ClosedBook from './ClosedBook';
import OpenBook from './OpenBook';

export const VintageBookshelf = ({ bookOpen, setBookOpen, currentSpread, setCurrentSpread }) => {
  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--background))] via-[hsl(35_25%_18%)] to-[hsl(var(--background))] grain"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(80, 60, 40, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(60, 45, 30, 0.1) 0%, transparent 50%)
          `
        }}
      />
      
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.3) 100%)'
        }}
      />

      <AnimatePresence mode="wait">
        {!bookOpen ? (
          <ClosedBook key="closed" onOpen={() => setBookOpen(true)} />
        ) : (
          <OpenBook 
            key="open" 
            currentSpread={currentSpread}
            setCurrentSpread={setCurrentSpread}
            onClose={() => setBookOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default VintageBookshelf;
