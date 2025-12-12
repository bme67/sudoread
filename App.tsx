import React, { useState, useEffect, useRef } from 'react';
import { Book, ReaderSettings, Theme, ViewState } from './types';
import { DEMO_BOOK } from './constants';

// --- Icons ---
const WriteIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
);
const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
);
const AaIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"/><path d="M12 11h5"/><path d="M12 8h5"/><path d="M4 15h4l2-4h6l2 4h4"/></svg>
);
const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
);
const XIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
);

// --- Components ---

const Header: React.FC<{ 
  onWrite: () => void, 
  onHome: () => void 
}> = ({ onWrite, onHome }) => (
  <header className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white sticky top-0 z-50">
    <div className="flex items-center gap-4 cursor-pointer" onClick={onHome}>
      <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-serif font-bold text-xl">
        L
      </div>
      <span className="font-serif font-bold text-xl tracking-tight hidden sm:block">Lumina</span>
    </div>
    <div className="flex items-center gap-4">
      <button 
        onClick={onWrite}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors"
      >
        <WriteIcon />
        <span className="hidden sm:inline">Write</span>
      </button>
      <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-gray-100">
         <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
      </div>
    </div>
  </header>
);

const BookCard: React.FC<{ book: Book, onClick: () => void }> = ({ book, onClick }) => (
  <div onClick={onClick} className="group cursor-pointer py-10 border-b border-gray-100 last:border-0">
    <div className="flex items-center gap-2 mb-3">
      <div className="w-5 h-5 rounded-full bg-gray-200">
        <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${book.author}`} alt="Author" className="rounded-full" />
      </div>
      <span className="text-sm font-medium text-gray-900">{book.author}</span>
      <span className="text-sm text-gray-400">·</span>
      <span className="text-sm text-gray-500">{new Date(book.createdAt).toLocaleDateString()}</span>
    </div>
    
    <div className="flex justify-between gap-8">
      <div className="flex-1">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:underline decoration-gray-400 decoration-1 underline-offset-4 leading-tight">
          {book.title}
        </h2>
        <p className="text-gray-500 font-serif leading-relaxed line-clamp-3 mb-4 hidden sm:block">
          {book.description || book.content.slice(0, 150) + "..."}
        </p>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {book.readTimeMinutes} min read
          </span>
        </div>
      </div>
      <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 flex-shrink-0 rounded-md overflow-hidden hidden sm:block">
         <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs text-center p-2">
            cover image
         </div>
      </div>
    </div>
  </div>
);

const Editor: React.FC<{ onCancel: () => void, onSave: (book: Book) => void }> = ({ onCancel, onSave }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const handleSave = () => {
    if (!title || !content) return;
    const newBook: Book = {
      id: Date.now().toString(),
      title,
      author: author || 'Anonymous',
      description: content.slice(0, 140) + '...',
      content,
      createdAt: Date.now(),
      readTimeMinutes: Math.ceil(content.split(' ').length / 200)
    };
    onSave(newBook);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-4">
             <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-serif font-bold">L</div>
             <span className="text-sm text-gray-500">Draft by {author || 'you'}</span>
        </div>
        <div className="flex items-center gap-3">
            <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full">
                <XIcon />
            </button>
            <button 
                onClick={handleSave}
                disabled={!title || !content}
                className="bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
                Publish
            </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-12">
            <input 
                type="text" 
                placeholder="Title" 
                className="w-full text-4xl sm:text-5xl font-serif font-bold text-gray-900 placeholder-gray-300 border-none outline-none mb-6 bg-transparent"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <input 
                type="text" 
                placeholder="Author Name" 
                className="w-full text-xl text-gray-600 placeholder-gray-300 border-none outline-none mb-12 bg-transparent"
                value={author}
                onChange={e => setAuthor(e.target.value)}
            />
            <textarea
                placeholder="Tell your story..."
                className="w-full h-[60vh] resize-none text-xl leading-relaxed font-serif text-gray-800 placeholder-gray-300 border-none outline-none bg-transparent"
                value={content}
                onChange={e => setContent(e.target.value)}
            />
        </div>
      </div>
    </div>
  );
};

const Reader: React.FC<{ 
  book: Book, 
  settings: ReaderSettings, 
  onSettingsChange: (s: ReaderSettings) => void,
  onBack: () => void 
}> = ({ book, settings, onSettingsChange, onBack }) => {
  const [showMenu, setShowMenu] = useState(false);

  // --- Styles based on theme ---
  const getThemeStyles = () => {
    switch (settings.theme) {
      case Theme.DARK:
        return {
          bg: 'bg-[#121212]',
          text: 'text-[#b3b3b3]',
          header: 'bg-[#121212] border-[#242424]',
          icon: 'text-[#a8a8a8]',
          popover: 'bg-[#242424] border-[#242424] text-white',
          accent: 'text-white'
        };
      case Theme.PAPER:
        return {
          bg: 'bg-[#f9f7f1]',
          text: 'text-[#38220f]',
          header: 'bg-[#f9f7f1] border-[#e6e0d0]',
          icon: 'text-[#5c4b37]',
          popover: 'bg-[#fdfbf7] border-[#e6e0d0] text-[#38220f] shadow-xl',
          accent: 'text-[#241c15]'
        };
      default: // Light
        return {
          bg: 'bg-white',
          text: 'text-[rgba(0,0,0,0.84)]',
          header: 'bg-white/95 backdrop-blur border-transparent',
          icon: 'text-[rgba(0,0,0,0.54)]',
          popover: 'bg-white border-gray-200 shadow-xl text-gray-900',
          accent: 'text-black'
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${styles.bg}`}>
      {/* Reader Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-40 px-4 h-16 flex items-center justify-between transition-colors duration-300 ${styles.header}`}>
        <button onClick={onBack} className={`p-2 rounded-full hover:bg-black/5 transition-colors ${styles.icon}`}>
          <BackIcon />
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className={`p-2 rounded-full hover:bg-black/5 transition-colors ${styles.icon}`}
          >
            <AaIcon />
          </button>
          
          {/* Typography Menu */}
          {showMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)}></div>
              <div className={`absolute right-0 top-12 w-64 p-4 rounded-lg border shadow-xl z-50 ${styles.popover}`}>
                {/* Font Size */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-60">Size</span>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => onSettingsChange({...settings, fontSize: Math.max(14, settings.fontSize - 2)})}
                      className="w-8 h-8 flex items-center justify-center hover:bg-black/5 rounded"
                    >A-</button>
                    <button 
                      onClick={() => onSettingsChange({...settings, fontSize: Math.min(32, settings.fontSize + 2)})}
                      className="w-8 h-8 flex items-center justify-center hover:bg-black/5 rounded font-bold text-lg"
                    >A+</button>
                  </div>
                </div>

                {/* Font Family */}
                <div className="flex items-center justify-between mb-6">
                   <span className="text-xs font-bold uppercase tracking-wider opacity-60">Font</span>
                   <div className="flex gap-2 text-sm">
                      <button 
                        onClick={() => onSettingsChange({...settings, fontFamily: 'sans'})}
                        className={`px-2 py-1 rounded ${settings.fontFamily === 'sans' ? 'bg-black/10 font-bold' : ''}`}
                      >Sans</button>
                      <button 
                        onClick={() => onSettingsChange({...settings, fontFamily: 'serif'})}
                        className={`px-2 py-1 rounded font-serif ${settings.fontFamily === 'serif' ? 'bg-black/10 font-bold' : ''}`}
                      >Serif</button>
                   </div>
                </div>

                {/* Theme */}
                <div>
                   <span className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2 block">Color</span>
                   <div className="flex gap-2">
                      <button 
                         onClick={() => onSettingsChange({...settings, theme: Theme.LIGHT})}
                         className={`w-8 h-8 rounded-full bg-white border border-gray-300 ${settings.theme === Theme.LIGHT ? 'ring-2 ring-green-500' : ''}`}
                         title="Light"
                      ></button>
                      <button 
                         onClick={() => onSettingsChange({...settings, theme: Theme.PAPER})}
                         className={`w-8 h-8 rounded-full bg-[#f9f7f1] border border-[#e6e0d0] ${settings.theme === Theme.PAPER ? 'ring-2 ring-green-500' : ''}`}
                         title="Paper"
                      ></button>
                      <button 
                         onClick={() => onSettingsChange({...settings, theme: Theme.DARK})}
                         className={`w-8 h-8 rounded-full bg-[#121212] border border-gray-700 ${settings.theme === Theme.DARK ? 'ring-2 ring-green-500' : ''}`}
                         title="Dark"
                      ></button>
                   </div>
                </div>
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Content */}
      <article className={`max-w-[680px] mx-auto px-6 pt-24 pb-32 transition-colors duration-300 ${styles.text}`}>
        <header className="mb-10 text-center sm:text-left">
           <h1 className={`text-3xl sm:text-5xl font-bold mb-6 leading-tight ${styles.accent} ${settings.fontFamily === 'sans' ? 'font-sans' : 'font-serif'}`}>
             {book.title}
           </h1>
           <div className="flex items-center justify-center sm:justify-start gap-3 opacity-80">
              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${book.author}`} alt={book.author} />
              </div>
              <div className="text-sm">
                 <p className="font-medium">{book.author}</p>
                 <p className="opacity-70">{new Date(book.createdAt).toLocaleDateString()} · {book.readTimeMinutes} min read</p>
              </div>
           </div>
        </header>

        <div 
          className={`prose prose-lg max-w-none whitespace-pre-line leading-relaxed transition-all
            ${settings.fontFamily === 'sans' ? 'font-sans' : 'font-serif'}
          `}
          style={{ 
             fontSize: `${settings.fontSize}px`,
             color: 'inherit', // Important to inherit text color from parent
             lineHeight: '1.8'
          }}
        >
          {book.content}
        </div>
        
        <div className="mt-16 pt-8 border-t border-current opacity-20 text-center text-sm italic font-serif">
           End of story
        </div>
      </article>
    </div>
  );
};


// --- Main App ---

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('library');
  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Initialize with DEMO_BOOK
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('lumina_books');
    if (saved) {
      return JSON.parse(saved);
    }
    return [DEMO_BOOK];
  });

  const [readerSettings, setReaderSettings] = useState<ReaderSettings>({
    theme: Theme.LIGHT,
    fontSize: 20,
    fontFamily: 'serif'
  });

  // Persist books
  useEffect(() => {
    localStorage.setItem('lumina_books', JSON.stringify(books));
  }, [books]);

  const handleOpenBook = (id: string) => {
    setActiveBookId(id);
    setView('reader');
    window.scrollTo(0, 0);
  };

  const handleSaveBook = (newBook: Book) => {
    setBooks(prev => [newBook, ...prev]);
    setView('library');
  };

  const getActiveBook = () => books.find(b => b.id === activeBookId) || books[0];

  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {view === 'library' && (
        <div className="min-h-screen bg-white">
          <Header onWrite={() => setView('editor')} onHome={() => setView('library')} />
          <main className="max-w-3xl mx-auto px-6 py-12">
             
             <div className="relative mb-8">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                 <SearchIcon />
               </div>
               <input
                 type="text"
                 className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-full leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-300 focus:border-gray-300 sm:text-sm transition-all shadow-sm"
                 placeholder="Search stories..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
               />
             </div>

             <div className="mb-12 border-b border-gray-100 pb-4 flex items-center gap-6 overflow-x-auto">
               <button className="text-sm font-medium text-black border-b border-black pb-4 whitespace-nowrap">For you</button>
               <button className="text-sm text-gray-500 pb-4 whitespace-nowrap hover:text-black transition-colors">Following</button>
               <button className="text-sm text-gray-500 pb-4 whitespace-nowrap hover:text-black transition-colors">Science</button>
               <button className="text-sm text-gray-500 pb-4 whitespace-nowrap hover:text-black transition-colors">Fiction</button>
             </div>
             
             <div className="space-y-4">
               {filteredBooks.map(book => (
                 <BookCard 
                   key={book.id} 
                   book={book} 
                   onClick={() => handleOpenBook(book.id)} 
                 />
               ))}
               
               {filteredBooks.length === 0 && (
                 <div className="text-center py-20">
                   <p className="text-gray-500">{searchQuery ? 'No stories match your search.' : 'No stories yet. Write one!'}</p>
                 </div>
               )}
             </div>
          </main>
        </div>
      )}

      {view === 'editor' && (
        <Editor 
          onCancel={() => setView('library')} 
          onSave={handleSaveBook} 
        />
      )}

      {view === 'reader' && (
        <Reader 
          book={getActiveBook()} 
          settings={readerSettings}
          onSettingsChange={setReaderSettings}
          onBack={() => setView('library')}
        />
      )}
    </>
  );
};

export default App;