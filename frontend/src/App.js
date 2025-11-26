import { useState } from 'react';
import '@/App.css';
import VintageBookshelf from '@/components/VintageBookshelf';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [bookOpen, setBookOpen] = useState(false);
  const [currentSpread, setCurrentSpread] = useState('menu');

  return (
    <div className="App">
      <VintageBookshelf 
        bookOpen={bookOpen}
        setBookOpen={setBookOpen}
        currentSpread={currentSpread}
        setCurrentSpread={setCurrentSpread}
      />
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'hsl(var(--parchment))',
            color: 'hsl(var(--ink-dark))',
            border: '1px solid hsl(var(--border))',
            fontFamily: "'EB Garamond', serif"
          }
        }}
      />
    </div>
  );
}

export default App;
