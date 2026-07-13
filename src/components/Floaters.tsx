import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, ArrowUp } from 'lucide-react';

interface FloatersProps {
  onOpenOrderModal: () => void;
}

export default function Floaters({ onOpenOrderModal }: FloatersProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 items-end">
      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="p-3.5 bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 rounded-full shadow-lg hover:shadow-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all border border-gray-100 dark:border-slate-700"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Call Button */}
      <motion.a
        href="tel:+919955363840"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-4 bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center border border-blue-500 hover:-translate-y-0.5"
        title="Emergency Call Now"
        aria-label="Emergency Call Now"
      >
        <Phone className="w-5.5 h-5.5" />
      </motion.a>

      {/* Floating WhatsApp Action Trigger */}
      <motion.button
        onClick={onOpenOrderModal}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-4 bg-teal-500 text-white rounded-full shadow-lg hover:shadow-xl hover:bg-teal-600 transition-all flex items-center justify-center border border-teal-400 hover:-translate-y-0.5"
        title="Order Medicines on WhatsApp"
        aria-label="Order Medicines on WhatsApp"
      >
        <MessageSquare className="w-5.5 h-5.5" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-400"></span>
        </span>
      </motion.button>
    </div>
  );
}
