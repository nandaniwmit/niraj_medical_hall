import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  ChevronRight, 
  Calendar, 
  User, 
  Clock, 
  X, 
  MessageSquare, 
  Phone,
  AlertTriangle
} from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import Floaters from './components/Floaters';
import WhatsAppOrderForm from './components/WhatsAppOrderForm';

// View modules
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ServicesView from './components/ServicesView';
import GalleryView from './components/GalleryView';
import ContactView from './components/ContactView';

import { ActiveTab, HealthTip } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Read persisted setting or default to false
    const saved = localStorage.getItem('niraj-dark-mode');
    return saved === 'true';
  });

  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [prefilledMedicine, setPrefilledMedicine] = useState('');
  const [readingBlog, setReadingBlog] = useState<HealthTip | null>(null);

  // Sync dark mode style class to root html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('niraj-dark-mode', String(darkMode));
  }, [darkMode]);

  // Handle click on medicine search item to fill order modal
  const handleSelectMedicineForOrder = (medicineName: string) => {
    setPrefilledMedicine(medicineName);
    setIsOrderModalOpen(true);
  };

  const handleSelectBlogForReading = (blog: HealthTip) => {
    setReadingBlog(blog);
  };

  // Render correct content view based on active tab
  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView 
            setActiveTab={setActiveTab}
            onOpenOrderModal={() => {
              setPrefilledMedicine('');
              setIsOrderModalOpen(true);
            }}
            onSelectMedicineForOrder={handleSelectMedicineForOrder}
            onSelectBlogForReading={handleSelectBlogForReading}
          />
        );
      case 'about':
        return (
          <AboutView 
            onOpenOrderModal={() => {
              setPrefilledMedicine('');
              setIsOrderModalOpen(true);
            }}
          />
        );
      case 'services':
        return (
          <ServicesView 
            onOpenOrderModal={() => {
              setPrefilledMedicine('');
              setIsOrderModalOpen(true);
            }}
            onSelectMedicineForOrder={handleSelectMedicineForOrder}
          />
        );
      case 'gallery':
        return <GalleryView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView 
            setActiveTab={setActiveTab}
            onOpenOrderModal={() => {
              setPrefilledMedicine('');
              setIsOrderModalOpen(true);
            }}
            onSelectMedicineForOrder={handleSelectMedicineForOrder}
            onSelectBlogForReading={handleSelectBlogForReading}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200 antialiased">
      
      {/* Dynamic SEO Tag & Schema Injector */}
      <SEOHead activeTab={activeTab} />

      {/* Main Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        onOpenOrderModal={() => {
          setPrefilledMedicine('');
          setIsOrderModalOpen(true);
        }}
      />

      {/* Breadcrumb strip for SEO and user path-finding */}
      {activeTab !== 'home' && (
        <div className="bg-gray-100/60 dark:bg-slate-900/60 border-b border-gray-200/50 dark:border-slate-800/80 transition-colors py-3.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
            <nav className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-bold" aria-label="Breadcrumb">
              <button 
                onClick={() => { setActiveTab('home'); window.scrollTo({ top: 0 }); }}
                className="hover:text-teal-500 flex items-center gap-1 transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-900 dark:text-white capitalize tracking-wide">
                {activeTab}
              </span>
            </nav>
          </div>
        </div>
      )}

      {/* Primary Page Content Wrapper */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Full-width Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Floating Call & WhatsApp Buttons */}
      <Floaters 
        onOpenOrderModal={() => {
          setPrefilledMedicine('');
          setIsOrderModalOpen(true);
        }} 
      />

      {/* Shared WhatsApp Order Modal Form */}
      <WhatsAppOrderForm 
        isOpen={isOrderModalOpen} 
        onClose={() => setIsOrderModalOpen(false)}
      />

      {/* Custom WhatsApp order form preset injector */}
      {isOrderModalOpen && prefilledMedicine && (
        <script type="text/javascript">
          {`
            setTimeout(() => {
              const medInput = document.getElementsByName('medicines')[0];
              if (medInput && !medInput.value) {
                medInput.value = "Inquiry regarding: ${prefilledMedicine}";
                // Trigger React internal state update by dispatching change event if needed
                const event = new Event('input', { bubbles: true });
                medInput.dispatchEvent(event);
              }
            }, 100);
          `}
        </script>
      )}

      {/* Blog Article Reader Modal */}
      <AnimatePresence>
        {readingBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingBlog(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-800 max-h-[85vh] flex flex-col z-10 text-left"
            >
              {/* Close Button absolute */}
              <button
                onClick={() => setReadingBlog(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/40 hover:bg-slate-900/60 text-white backdrop-blur-xs transition-colors"
                title="Close Article"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex-1 overflow-y-auto">
                <div className="h-64 sm:h-80 w-full overflow-hidden relative">
                  <img 
                    src={readingBlog.imageUrl} 
                    alt={readingBlog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                    <span className="bg-teal-500 text-white text-[9px] font-black px-2.5 py-1 rounded-sm uppercase tracking-wider">
                      {readingBlog.category}
                    </span>
                    <h3 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">
                      {readingBlog.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap gap-4 items-center text-xs text-gray-500 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-slate-800 pb-4">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4 text-teal-500" /> By {readingBlog.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-teal-500" /> {readingBlog.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-teal-500" /> {readingBlog.readTime}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-gray-700 dark:text-gray-200 leading-relaxed font-medium">
                    {readingBlog.excerpt}
                  </p>

                  <div className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
                    <p>{readingBlog.content}</p>
                    <p>
                      At Niraj Medical Store, we are highly committed to wellness advocacy. Storing medications correctly, understanding potential side effects, and maintaining close contact with your personal doctor are fundamental to patient safety. If you have any questions or would like to confirm the availability of any drugs discussed above, please click the inquiry button below.
                    </p>
                  </div>

                  {/* Disclaimer banner inside reader */}
                  <div className="p-3.5 bg-yellow-50 dark:bg-yellow-950/10 rounded-2xl border border-yellow-100 dark:border-yellow-900/30 flex gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-yellow-800 dark:text-yellow-300 leading-relaxed">
                      <strong>Medical Disclaimer:</strong> This article is for informational, education and awareness support only. Always refer prescription changes and critical medication schedules to your doctor first.
                    </p>
                  </div>
                </div>
              </div>

              {/* Reader Footer Actions */}
              <div className="p-5 border-t border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-950/30 flex flex-col sm:flex-row gap-3 justify-between items-center">
                <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">
                  Niraj Medical Store • Tekari
                </span>
                <div className="flex gap-2.5 w-full sm:w-auto">
                  <button
                    onClick={() => setReadingBlog(null)}
                    className="flex-1 sm:flex-initial px-5 py-2.5 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 text-center"
                  >
                    Close Article
                  </button>
                  <button
                    onClick={() => {
                      setReadingBlog(null);
                      handleSelectMedicineForOrder(`Inquiry regarding article: ${readingBlog.title}`);
                    }}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white text-xs font-black rounded-xl shadow-md transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Ask Niraj Kumar</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
