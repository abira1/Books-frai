import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export const ClosedBook = ({ onOpen }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative z-10 cursor-pointer group"
      onClick={onOpen}
    >
      <div 
        className="absolute inset-0 blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700"
        style={{
          background: 'radial-gradient(ellipse, rgba(210, 180, 140, 0.6) 0%, transparent 70%)'
        }}
      />

      <motion.div
        whileHover={{ scale: 1.02, y: -8 }}
        transition={{ duration: 0.3 }}
        className="relative book-shadow"
      >
        <div 
          className="relative w-[420px] h-[580px] rounded-r-lg overflow-hidden leather-texture"
          style={{
            background: `linear-gradient(135deg, 
              hsl(var(--leather-dark)) 0%, 
              hsl(var(--leather)) 40%, 
              hsl(var(--leather-dark)) 100%)`,
            boxShadow: `
              inset 0 0 60px rgba(0, 0, 0, 0.3),
              inset -3px 0 15px rgba(0, 0, 0, 0.4),
              0 20px 60px -10px rgba(0, 0, 0, 0.5)
            `
          }}
        >
          <div 
            className="absolute left-0 top-0 bottom-0 w-12"
            style={{
              background: 'linear-gradient(to right, rgba(0, 0, 0, 0.5) 0%, transparent 100%)'
            }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
            <div 
              className="absolute inset-8 rounded-md pointer-events-none"
              style={{
                border: '2px solid rgba(210, 180, 140, 0.3)',
                boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.1), inset 0 -2px 4px rgba(0, 0, 0, 0.2)'
              }}
            />

            <motion.div
              animate={{ 
                textShadow: [
                  '0 1px 2px rgba(0, 0, 0, 0.5)',
                  '0 2px 8px rgba(210, 180, 140, 0.4), 0 1px 2px rgba(0, 0, 0, 0.5)',
                  '0 1px 2px rgba(0, 0, 0, 0.5)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-center space-y-6 relative z-10"
            >
              <div className="w-16 h-16 mx-auto mb-6 opacity-70">
                <BookOpen className="w-full h-full" style={{ color: 'hsl(var(--gold))' }} />
              </div>
              
              <h1 
                className="text-5xl font-bold tracking-wider leading-tight"
                style={{ 
                  color: 'hsl(var(--gold))',
                  fontFamily: "'EB Garamond', serif",
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.6), 0 0 20px rgba(210, 180, 140, 0.3)'
                }}
              >
                THE ANTIQUARIAN'S
                <br />
                <span className="text-4xl">Collection</span>
              </h1>
              
              <div className="flex items-center gap-3 justify-center mt-6">
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-[hsl(var(--gold-muted))] to-transparent" />
                <span 
                  className="text-sm tracking-[0.3em] uppercase opacity-70"
                  style={{ color: 'hsl(var(--gold-muted))' }}
                >
                  EST. 1847
                </span>
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-[hsl(var(--gold-muted))] to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.7, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-16 text-center"
            >
              <p 
                className="text-sm tracking-widest"
                style={{ color: 'hsl(var(--gold-muted))' }}
              >
                Click to Open
              </p>
            </motion.div>
          </div>

          <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 opacity-30" 
            style={{ borderColor: 'hsl(var(--gold-muted))' }} 
          />
          <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 opacity-30" 
            style={{ borderColor: 'hsl(var(--gold-muted))' }} 
          />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 opacity-30" 
            style={{ borderColor: 'hsl(var(--gold-muted))' }} 
          />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 opacity-30" 
            style={{ borderColor: 'hsl(var(--gold-muted))' }} 
          />
        </div>

        <div 
          className="absolute right-0 top-6 bottom-6 w-4"
          style={{
            background: `repeating-linear-gradient(
              to bottom,
              hsl(var(--parchment)) 0px,
              hsl(var(--parchment-shadow)) 1px,
              hsl(var(--parchment)) 2px
            )`,
            boxShadow: '2px 0 8px rgba(0, 0, 0, 0.3)'
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default ClosedBook;
