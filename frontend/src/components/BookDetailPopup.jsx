import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, DollarSign, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export const BookDetailPopup = ({ book, onClose }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      toast.success(`Added "${book.title}" to your collection`, {
        description: 'Visit the cart to complete your purchase',
        duration: 3000
      });
      setIsAdding(false);
      onClose();
    }, 800);
  };

  return (
    <AnimatePresence>
      {book && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
            style={{ background: 'rgba(0, 0, 0, 0.7)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full paper-texture grain"
              style={{
                background: 'linear-gradient(135deg, hsl(var(--parchment)) 0%, hsl(var(--parchment-dark)) 100%)',
                boxShadow: `
                  0 20px 60px rgba(0, 0, 0, 0.5),
                  0 0 0 1px rgba(0, 0, 0, 0.1),
                  inset 0 1px 0 rgba(255, 255, 255, 0.3)
                `,
                borderRadius: '12px'
              }}
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-10"
                style={{
                  background: 'hsl(var(--leather))',
                  color: 'hsl(var(--parchment))',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
                }}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8">
                <div 
                  className="border-2 p-6"
                  style={{
                    borderColor: 'hsl(var(--ink-faded) / 0.3)',
                    borderStyle: 'double'
                  }}
                >
                  <div className="flex gap-8">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="flex-shrink-0"
                    >
                      <div 
                        className="w-48 aspect-[2/3] rounded-sm overflow-hidden"
                        style={{
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(0, 0, 0, 0.1)'
                        }}
                      >
                        <img
                          src={book.cover}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="flex-1 space-y-6"
                    >
                      <div>
                        <h2 
                          className="text-4xl font-bold mb-3 leading-tight"
                          style={{ 
                            color: 'hsl(var(--ink-dark))',
                            fontFamily: "'Cormorant Garamond', serif"
                          }}
                        >
                          {book.title}
                        </h2>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <User className="w-4 h-4" style={{ color: 'hsl(var(--leather))' }} />
                            <span 
                              className="text-lg font-medium"
                              style={{ color: 'hsl(var(--ink))' }}
                            >
                              {book.author}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <Calendar className="w-4 h-4" style={{ color: 'hsl(var(--leather))' }} />
                            <span 
                              className="text-base"
                              style={{ color: 'hsl(var(--ink-faded))' }}
                            >
                              Published {book.year}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div 
                        className="h-px w-full"
                        style={{ background: 'hsl(var(--ink-faded) / 0.2)' }}
                      />

                      <div>
                        <h3 
                          className="text-sm uppercase tracking-wider mb-2 font-semibold"
                          style={{ color: 'hsl(var(--leather))' }}
                        >
                          Synopsis
                        </h3>
                        <p 
                          className="text-base leading-relaxed"
                          style={{ 
                            color: 'hsl(var(--ink))',
                            fontFamily: "'EB Garamond', serif"
                          }}
                        >
                          {book.summary}
                        </p>
                      </div>

                      <div 
                        className="h-px w-full"
                        style={{ background: 'hsl(var(--ink-faded) / 0.2)' }}
                      />

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-5 h-5" style={{ color: 'hsl(var(--gold))' }} />
                          <span 
                            className="text-3xl font-bold"
                            style={{ 
                              color: 'hsl(var(--leather-dark))',
                              fontFamily: "'Cormorant Garamond', serif"
                            }}
                          >
                            {book.price}
                          </span>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleAddToCart}
                          disabled={isAdding}
                          className="px-6 py-3 rounded-md flex items-center gap-2 font-semibold transition-all duration-300"
                          style={{
                            background: isAdding ? 'hsl(var(--leather) / 0.5)' : 'hsl(var(--leather))',
                            color: 'hsl(var(--parchment))',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                          }}
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>{isAdding ? 'Adding...' : 'Add to Cart'}</span>
                        </motion.button>
                      </div>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 pt-6"
                    style={{
                      borderTop: '1px dashed hsl(var(--ink-faded) / 0.2)'
                    }}
                  >
                    <p 
                      className="text-xs text-center italic"
                      style={{ color: 'hsl(var(--ink-faded))' }}
                    >
                      All volumes are carefully restored first editions, bound in fine leather with gilt edges.
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookDetailPopup;
