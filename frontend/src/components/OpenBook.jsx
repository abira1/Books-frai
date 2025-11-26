import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import MenuSpread from './spreads/MenuSpread';
import CategorySpread from './spreads/CategorySpread';
import BookDetailPopup from './BookDetailPopup';
import { X } from 'lucide-react';
import { booksData, categories } from '../data/booksData';

export const OpenBook = ({ currentSpread, setCurrentSpread, onClose }) => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [turningPage, setTurningPage] = useState(false);
  const [flipDirection, setFlipDirection] = useState('forward');

  const handleCategoryClick = (categoryId) => {
    setFlipDirection('forward');
    setTurningPage(true);
    setTimeout(() => {
      setCurrentSpread(categoryId);
      setTimeout(() => setTurningPage(false), 100);
    }, 800);
  };

  const handleBackToMenu = () => {
    setFlipDirection('backward');
    setTurningPage(true);
    setTimeout(() => {
      setCurrentSpread('menu');
      setTimeout(() => setTurningPage(false), 100);
    }, 800);
  };

  const currentCategory = categories.find(cat => cat.id === currentSpread);
  const currentBooks = booksData[currentSpread] || [];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateY: -30 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-10 flex items-center justify-center"
        style={{ perspective: '2500px', perspectiveOrigin: 'center center' }}
      >
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={onClose}
          className="absolute -top-12 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          style={{
            background: 'hsl(var(--leather))',
            color: 'hsl(var(--gold))',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
          }}
        >
          <X className="w-5 h-5" />
        </motion.button>

        <div className="relative book-shadow" style={{ transformStyle: 'preserve-3d' }}>
          <div className="flex gap-1 relative">
            {/* Left Page - Static */}
            <motion.div
              className="w-[480px] h-[680px] paper-texture page-shadow relative overflow-hidden"
              style={{
                background: 'linear-gradient(to right, hsl(var(--parchment-dark)) 0%, hsl(var(--parchment)) 5%, hsl(var(--parchment)) 100%)',
                borderRadius: '8px 0 0 8px',
                boxShadow: 'inset 3px 0 10px rgba(0, 0, 0, 0.1)'
              }}
            >
              {currentSpread === 'menu' ? (
                <MenuSpread.LeftPage />
              ) : (
                <CategorySpread.LeftPage 
                  category={currentCategory}
                  onBack={handleBackToMenu}
                />
              )}
            </motion.div>

            {/* Book Spine */}
            <div 
              className="w-8 relative z-10"
              style={{
                background: 'linear-gradient(to right, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 50%, rgba(0, 0, 0, 0.3) 100%)'
              }}
            />

            {/* Right Page - Static */}
            <motion.div
              className="w-[480px] h-[680px] paper-texture page-shadow relative overflow-hidden"
              style={{
                background: 'linear-gradient(to left, hsl(var(--parchment-dark)) 0%, hsl(var(--parchment)) 5%, hsl(var(--parchment)) 100%)',
                borderRadius: '0 8px 8px 0',
                boxShadow: 'inset -3px 0 10px rgba(0, 0, 0, 0.1)'
              }}
            >
              {currentSpread === 'menu' ? (
                <MenuSpread.RightPage 
                  categories={categories}
                  onCategoryClick={handleCategoryClick}
                />
              ) : (
                <CategorySpread.RightPage 
                  books={currentBooks}
                  onBookClick={setSelectedBook}
                />
              )}
            </motion.div>

            {/* Animated Flipping Page Overlay */}
            <AnimatePresence>
              {turningPage && (
                <motion.div
                  key="flipping-page"
                  className="absolute top-0 w-[480px] h-[680px] paper-texture pointer-events-none"
                  style={{
                    left: flipDirection === 'forward' ? '488px' : '0px',
                    transformOrigin: flipDirection === 'forward' ? 'left center' : 'right center',
                    transformStyle: 'preserve-3d',
                    zIndex: 50,
                    background: 'linear-gradient(to right, hsl(var(--parchment-dark)) 0%, hsl(var(--parchment)) 5%, hsl(var(--parchment)) 100%)',
                    borderRadius: flipDirection === 'forward' ? '0 8px 8px 0' : '8px 0 0 8px',
                  }}
                  initial={{ 
                    rotateY: 0,
                    boxShadow: '0 0 0 rgba(0, 0, 0, 0)'
                  }}
                  animate={{ 
                    rotateY: flipDirection === 'forward' ? -180 : 180,
                    boxShadow: [
                      '0 0 0 rgba(0, 0, 0, 0)',
                      '0 20px 60px rgba(0, 0, 0, 0.5)',
                      '0 0 0 rgba(0, 0, 0, 0)'
                    ]
                  }}
                  exit={{ 
                    rotateY: flipDirection === 'forward' ? -180 : 180,
                    opacity: 0
                  }}
                  transition={{ 
                    duration: 0.8,
                    ease: [0.65, 0, 0.35, 1],
                    times: [0, 0.5, 1]
                  }}
                >
                  {/* Front of flipping page */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      background: 'linear-gradient(to right, hsl(var(--parchment)) 0%, hsl(var(--parchment-dark)) 100%)'
                    }}
                  >
                    <div 
                      className="w-full h-full paper-texture"
                      style={{
                        background: `
                          linear-gradient(${flipDirection === 'forward' ? '90deg' : '270deg'}, 
                            rgba(0, 0, 0, 0) 0%, 
                            rgba(0, 0, 0, 0.1) 50%, 
                            rgba(0, 0, 0, 0.2) 100%)
                        `
                      }}
                    />
                  </div>
                  
                  {/* Back of flipping page */}
                  <div 
                    className="absolute inset-0 overflow-hidden"
                    style={{ 
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      background: 'linear-gradient(to left, hsl(var(--parchment)) 0%, hsl(var(--parchment-dark)) 100%)'
                    }}
                  >
                    <div 
                      className="w-full h-full paper-texture"
                      style={{
                        background: `
                          linear-gradient(${flipDirection === 'forward' ? '270deg' : '90deg'}, 
                            rgba(0, 0, 0, 0) 0%, 
                            rgba(0, 0, 0, 0.1) 50%, 
                            rgba(0, 0, 0, 0.2) 100%)
                        `
                      }}
                    />
                  </div>

                  {/* Page curl shadow */}
                  <div
                    className="absolute inset-y-0 w-12"
                    style={{
                      [flipDirection === 'forward' ? 'left' : 'right']: 0,
                      background: `linear-gradient(to ${flipDirection === 'forward' ? 'right' : 'left'}, rgba(0, 0, 0, 0.3) 0%, transparent 100%)`,
                      backfaceVisibility: 'hidden',
                      pointerEvents: 'none'
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <BookDetailPopup 
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </>
  );
};

export default OpenBook;
