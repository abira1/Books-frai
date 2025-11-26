import { motion } from 'framer-motion';
import { BookMarked, Scroll } from 'lucide-react';

const LeftPage = () => {
  return (
    <div className="p-12 h-full flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center space-y-6"
        >
          <div className="w-24 h-24 mx-auto opacity-60">
            <BookMarked 
              className="w-full h-full" 
              style={{ color: 'hsl(var(--ink))' }}
              strokeWidth={1}
            />
          </div>
          
          <div className="space-y-3">
            <h2 
              className="text-6xl font-bold tracking-tight"
              style={{ 
                color: 'hsl(var(--ink-dark))',
                fontFamily: "'Cormorant Garamond', serif",
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
              }}
            >
              The Antiquarian's
              <br />
              Collection
            </h2>
            
            <div className="flex items-center gap-3 justify-center pt-2">
              <div className="h-px w-16 bg-[hsl(var(--ink-faded))]" />
              <Scroll className="w-4 h-4 opacity-50" style={{ color: 'hsl(var(--ink))' }} />
              <div className="h-px w-16 bg-[hsl(var(--ink-faded))]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-xs text-center space-y-4"
        >
          <p 
            className="text-base leading-relaxed italic"
            style={{ 
              color: 'hsl(var(--ink-faded))',
              fontFamily: "'EB Garamond', serif"
            }}
          >
            "Within these pages lie treasures of wisdom and imagination, 
            carefully curated from the great libraries of antiquity."
          </p>
          
          <div className="pt-4">
            <p 
              className="text-xs tracking-widest uppercase opacity-60"
              style={{ color: 'hsl(var(--ink-faded))' }}
            >
              Established 1847
            </p>
          </div>
        </motion.div>
      </div>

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
          Page I
        </p>
      </motion.div>
    </div>
  );
};

const RightPage = ({ categories, onCategoryClick }) => {
  return (
    <div className="p-12 h-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8"
      >
        <h3 
          className="text-4xl font-bold mb-2 text-center"
          style={{ 
            color: 'hsl(var(--ink-dark))',
            fontFamily: "'Cormorant Garamond', serif"
          }}
        >
          Table of Collections
        </h3>
        <div className="h-px w-32 mx-auto bg-[hsl(var(--ink-faded))] opacity-50" />
      </motion.div>

      <div className="flex-1 space-y-6">
        {categories.map((category, index) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            onClick={() => onCategoryClick(category.id)}
            className="w-full text-left group relative"
          >
            <div 
              className="p-6 rounded-md transition-all duration-300"
              style={{
                background: 'transparent',
                border: '1px solid hsl(var(--border))',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'hsl(var(--muted))';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
              }}
            >
              <div className="flex items-start gap-4">
                <div 
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'hsl(var(--leather) / 0.2)' }}
                >
                  <span 
                    className="text-sm font-bold"
                    style={{ color: 'hsl(var(--leather-dark))' }}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                </div>
                
                <div className="flex-1">
                  <h4 
                    className="text-xl font-semibold mb-1 group-hover:translate-x-1 transition-transform duration-300"
                    style={{ 
                      color: 'hsl(var(--ink-dark))',
                      fontFamily: "'EB Garamond', serif"
                    }}
                  >
                    {category.name}
                  </h4>
                  <p 
                    className="text-sm leading-snug"
                    style={{ color: 'hsl(var(--ink-faded))' }}
                  >
                    {category.description.substring(0, 80)}...
                  </p>
                </div>

                <motion.div
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: 'hsl(var(--leather))' }}
                >
                  →
                </motion.div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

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
          Page II
        </p>
      </motion.div>
    </div>
  );
};

const MenuSpread = {
  LeftPage,
  RightPage
};

export default MenuSpread;
