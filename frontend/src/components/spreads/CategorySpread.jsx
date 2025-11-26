import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const LeftPage = ({ category, onBack }) => {
  if (!category) return null;

  return (
    <div className="p-12 h-full flex flex-col">
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        onClick={onBack}
        className="flex items-center gap-2 mb-8 group w-fit"
      >
        <ArrowLeft 
          className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" 
          style={{ color: 'hsl(var(--leather))' }}
        />
        <span 
          className="text-sm tracking-wide"
          style={{ color: 'hsl(var(--leather))' }}
        >
          Return to Menu
        </span>
      </motion.button>

      <div className="flex-1 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="w-16 h-16 mb-6 opacity-50">
            <BookOpen 
              className="w-full h-full" 
              style={{ color: 'hsl(var(--ink))' }}
              strokeWidth={1}
            />
          </div>
          
          <h2 
            className="text-5xl font-bold mb-4 leading-tight"
            style={{ 
              color: 'hsl(var(--ink-dark))',
              fontFamily: "'Cormorant Garamond', serif"
            }}
          >
            {category.name}
          </h2>
          
          <div className="h-px w-24 bg-[hsl(var(--ink-faded))] opacity-50 mb-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex-1"
        >
          <div 
            className="p-6 rounded-md mb-6"
            style={{
              background: 'hsl(var(--muted) / 0.3)',
              border: '1px solid hsl(var(--border))'
            }}
          >
            <p 
              className="text-lg leading-relaxed italic"
              style={{ 
                color: 'hsl(var(--ink))',
                fontFamily: "'EB Garamond', serif"
              }}
            >
              "{category.description}"
            </p>
          </div>

          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-sm leading-relaxed"
              style={{ color: 'hsl(var(--ink-faded))' }}
            >
              <p className="mb-3">
                Each volume in this collection has been carefully selected for its 
                enduring significance and literary merit. These works represent the 
                pinnacle of their respective genres.
              </p>
              <p>
                To examine a volume more closely, simply select its cover from the 
                facing page. A detailed catalog card shall appear with further information.
              </p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center pt-4"
        >
          <p 
            className="text-xs tracking-wider opacity-40"
            style={{ color: 'hsl(var(--ink))' }}
          >
            Collection · {category.name}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

const RightPage = ({ books, onBookClick }) => {
  return (
    <div className="p-12 h-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-6"
      >
        <h3 
          className="text-3xl font-bold text-center mb-2"
          style={{ 
            color: 'hsl(var(--ink-dark))',
            fontFamily: "'Cormorant Garamond', serif"
          }}
        >
          Available Volumes
        </h3>
        <div className="h-px w-24 mx-auto bg-[hsl(var(--ink-faded))] opacity-50" />
      </motion.div>

      <ScrollArea className="flex-1 pr-4">
        <div className="grid grid-cols-2 gap-6">
          {books.map((book, index) => (
            <motion.button
              key={book.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => onBookClick(book)}
              className="group"
            >
              <div className="relative">
                <div 
                  className="aspect-[2/3] rounded-sm overflow-hidden relative"
                  style={{
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.7) 100%)'
                    }}
                  >
                    <span 
                      className="text-sm tracking-wider px-4 py-2 rounded-full"
                      style={{
                        background: 'hsl(var(--parchment))',
                        color: 'hsl(var(--ink-dark))'
                      }}
                    >
                      View Details
                    </span>
                  </div>
                </div>

                <div 
                  className="absolute -bottom-2 -right-2 w-8 h-10 flex items-center justify-center text-xs font-bold rounded-sm"
                  style={{
                    background: 'hsl(var(--crimson))',
                    color: 'hsl(var(--parchment))',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
                    transform: 'rotate(8deg)'
                  }}
                >
                  {book.year.substring(0, 4)}
                </div>
              </div>

              <div className="mt-3 text-center">
                <h4 
                  className="text-sm font-semibold line-clamp-2 mb-1 group-hover:text-[hsl(var(--leather))] transition-colors duration-300"
                  style={{ 
                    color: 'hsl(var(--ink-dark))',
                    fontFamily: "'EB Garamond', serif"
                  }}
                >
                  {book.title}
                </h4>
                <p 
                  className="text-xs"
                  style={{ color: 'hsl(var(--ink-faded))' }}
                >
                  {book.author}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </ScrollArea>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="text-center pt-4"
      >
        <p 
          className="text-xs tracking-wider opacity-40"
          style={{ color: 'hsl(var(--ink))' }}
        >
          Catalog
        </p>
      </motion.div>
    </div>
  );
};

const CategorySpread = {
  LeftPage,
  RightPage
};

export default CategorySpread;
