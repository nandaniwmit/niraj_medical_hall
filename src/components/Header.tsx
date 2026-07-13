import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pill, 
  Menu, 
  X, 
  Phone, 
  MessageSquare, 
  Sun, 
  Moon, 
  Activity, 
  Clock 
} from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenOrderModal: () => void;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  darkMode, 
  setDarkMode,
  onOpenOrderModal
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId as ActiveTab);
    setIsOpen(false);
    // Smooth scroll to top of viewport
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Emergency Strip */}
      <div className="bg-red-600 text-white py-1 px-4 text-center text-xs md:text-sm font-semibold flex items-center justify-center gap-2 z-50 relative">
        <Activity className="w-4 h-4 animate-pulse" />
        <span>Emergency Contact: +91-9955363840 (Available on Call)</span>
        <span className="hidden md:inline">|</span>
        <span className="hidden md:flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" /> Store Hours: 8:00 AM - 10:00 PM (Everyday)
        </span>
      </div>

      <header id="app-header" className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-colors duration-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Branding Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => handleNavClick('home')}
            >
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white shadow-md shadow-teal-500/20 transform hover:scale-105 transition-transform shrink-0">
                <Pill className="w-5.5 h-5.5 transform -rotate-45" />
              </div>
              <div className="text-left">
                <h1 className="text-lg font-bold text-slate-800 dark:text-white leading-none tracking-tight">
                  NIRAJ MEDICAL STORE
                </h1>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-widest uppercase mt-1">
                  Trusted Pharmacy Since 1998
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {menuItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3.5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/20' 
                        : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div 
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-500 rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Action Buttons & Toggle */}
            <div className="hidden md:flex items-center gap-3">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors border border-gray-100 dark:border-slate-800"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
              </button>

              {/* Call Now Button */}
              <a 
                href="tel:+919955363840"
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-2 transition-all border-0 shadow-xs"
              >
                <Phone className="w-4 h-4 text-teal-500" />
                <span>Call Support</span>
              </a>

              {/* WhatsApp Quick Order Button */}
              <button
                onClick={onOpenOrderModal}
                className="px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-full text-xs font-bold shadow-lg shadow-teal-500/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Order</span>
              </button>
            </div>

            {/* Mobile Menu Actions & Trigger */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800"
              >
                {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-teal-600" />}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-4 pt-3 pb-6 space-y-2">
                {menuItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${
                        isActive 
                          ? 'bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400' 
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <div className="pt-4 grid grid-cols-2 gap-3 border-t border-gray-100 dark:border-slate-800">
                  <a
                    href="tel:+919955363840"
                    className="flex items-center justify-center gap-1.5 py-3 rounded-xl border border-gray-200 dark:border-slate-700 text-sm font-bold text-gray-700 dark:text-gray-300"
                  >
                    <Phone className="w-4 h-4 text-teal-500" />
                    <span>Call Now</span>
                  </a>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenOrderModal();
                    }}
                    className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-teal-500 text-white text-sm font-bold shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Order Now</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
