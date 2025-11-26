export const booksData = {
  fiction: [
    { 
      id: 1, 
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      year: '1813',
      price: '$24.99',
      cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
      summary: 'A timeless tale of love, manners, and misunderstandings in Georgian England. Follow Elizabeth Bennet as she navigates societal expectations and matters of the heart.'
    },
    { 
      id: 2, 
      title: 'Moby Dick',
      author: 'Herman Melville',
      year: '1851',
      price: '$29.99',
      cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop',
      summary: 'The epic tale of Captain Ahab\'s obsessive quest for revenge against the white whale that maimed him. A profound meditation on obsession, fate, and the human condition.'
    },
    { 
      id: 3, 
      title: 'Wuthering Heights',
      author: 'Emily Brontë',
      year: '1847',
      price: '$22.99',
      cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
      summary: 'A passionate and dark tale of love and revenge on the Yorkshire moors. The destructive relationship between Heathcliff and Catherine echoes through generations.'
    },
    { 
      id: 4, 
      title: 'Great Expectations',
      author: 'Charles Dickens',
      year: '1861',
      price: '$26.99',
      cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop',
      summary: 'Young Pip\'s journey from humble origins to gentleman, filled with memorable characters and profound insights into Victorian society and human nature.'
    }
  ],
  poetry: [
    { 
      id: 5, 
      title: 'Leaves of Grass',
      author: 'Walt Whitman',
      year: '1855',
      price: '$19.99',
      cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
      summary: 'A revolutionary collection celebrating democracy, nature, and the human spirit. Whitman\'s free verse changed American poetry forever.'
    },
    { 
      id: 6, 
      title: 'The Raven',
      author: 'Edgar Allan Poe',
      year: '1845',
      price: '$15.99',
      cover: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop',
      summary: 'A haunting narrative poem of loss and despair. The mysterious raven\'s refrain of "Nevermore" has echoed through literature for generations.'
    },
    { 
      id: 7, 
      title: 'Songs of Innocence',
      author: 'William Blake',
      year: '1789',
      price: '$21.99',
      cover: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop',
      summary: 'Blake\'s illuminated poems exploring themes of childhood, innocence, and the divine. Each page a masterpiece of poetry and art.'
    }
  ],
  philosophy: [
    { 
      id: 8, 
      title: 'Meditations',
      author: 'Marcus Aurelius',
      year: '180 AD',
      price: '$18.99',
      cover: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop',
      summary: 'The personal writings of the Roman Emperor, offering timeless wisdom on virtue, mortality, and living a meaningful life guided by reason.'
    },
    { 
      id: 9, 
      title: 'Beyond Good and Evil',
      author: 'Friedrich Nietzsche',
      year: '1886',
      price: '$23.99',
      cover: 'https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=400&h=600&fit=crop',
      summary: 'Nietzsche\'s radical critique of traditional morality and his vision of the philosopher of the future. A cornerstone of existential thought.'
    },
    { 
      id: 10, 
      title: 'The Republic',
      author: 'Plato',
      year: '375 BC',
      price: '$27.99',
      cover: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=600&fit=crop',
      summary: 'Plato\'s profound dialogue on justice, the ideal state, and the nature of reality. The allegory of the cave remains one of philosophy\'s most powerful metaphors.'
    }
  ],
  history: [
    { 
      id: 11, 
      title: 'The Decline and Fall',
      author: 'Edward Gibbon',
      year: '1776',
      price: '$34.99',
      cover: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&h=600&fit=crop',
      summary: 'Gibbon\'s monumental work chronicling the fall of the Roman Empire. A masterpiece of historical scholarship and literary style.'
    },
    { 
      id: 12, 
      title: 'The History',
      author: 'Herodotus',
      year: '440 BC',
      price: '$28.99',
      cover: 'https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=400&h=600&fit=crop',
      summary: 'The Father of History\'s account of the Greco-Persian Wars, filled with fascinating tales of ancient peoples, customs, and conflicts.'
    },
    { 
      id: 13, 
      title: 'The Prince',
      author: 'Niccolò Machiavelli',
      year: '1532',
      price: '$16.99',
      cover: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop',
      summary: 'A pragmatic treatise on political power that shocked Renaissance Europe. Machiavelli\'s insights into leadership remain controversial and relevant.'
    }
  ]
};

export const categories = [
  { 
    id: 'fiction', 
    name: 'Classic Fiction',
    description: 'Journey through the finest works of narrative literature, where timeless stories capture the essence of the human experience. From drawing rooms to wild seas, these tales have enchanted readers for generations.'
  },
  { 
    id: 'poetry', 
    name: 'Poetry & Verse',
    description: 'Discover the rhythmic beauty of language distilled to its purest form. These collections of verse explore love, loss, nature, and the sublime through the pens of master poets.'
  },
  { 
    id: 'philosophy', 
    name: 'Philosophy',
    description: 'Explore the eternal questions of existence, morality, and knowledge through the wisdom of great thinkers. These profound works challenge and illuminate the nature of reality itself.'
  },
  { 
    id: 'history', 
    name: 'History & Politics',
    description: 'Delve into the chronicles of empires, the rise and fall of civilizations, and the lessons learned from humanity\'s past. These volumes preserve the memory of ages gone by.'
  }
];
