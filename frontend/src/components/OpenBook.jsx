import { motion } from 'framer-motion';
import { useState } from 'react';
import MenuSpread from './spreads/MenuSpread';
import CategorySpread from './spreads/CategorySpread';
import BookDetailPopup from './BookDetailPopup';
import { X } from 'lucide-react';
import { booksData, categories } from '../data/booksData';

export const OpenBook = ({ currentSpread, setCurrentSpread, onClose }) => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [turningPage, setTurningPage] = useState(false);

  const handleCategoryClick = (categoryId) => {
    setTurningPage(true);
    setTimeout(() => {
      setCurrentSpread(categoryId);
      setTurningPage(false);
    }, 600);
  };

  const handleBackToMenu = () => {
    setTurningPage(true);
    setTimeout(() => {
      setCurrentSpread('menu');
      setTurningPage(false);
    }, 600);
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
        style={{ perspective: '2000px' }}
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

        <motion.div
          className="relative book-shadow"
          animate={turningPage ? { rotateY: [0, 5, -5, 0] } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex gap-1">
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

            <div 
              className="w-8 relative"
              style={{
                background: 'linear-gradient(to right, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 50%, rgba(0, 0, 0, 0.3) 100%)'
              }}
            />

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
          </div>
        </motion.div>
      </motion.div>

      <BookDetailPopup 
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </>
  );
};

export default OpenBook;
