import { Pill, Phone, MessageSquare, MapPin, Clock, ArrowUp, ArrowRight, ShieldCheck } from 'lucide-react';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleLinkClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-gray-400 border-t border-slate-900 transition-colors">
      
      {/* Top CTA Strip */}
      <div className="border-b border-slate-900 py-10 bg-radial from-slate-900/40 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-left">
          <div className="space-y-1">
            <h4 className="text-xl font-bold text-white">Need Medicine Availability Advice?</h4>
            <p className="text-xs text-gray-500">Share your prescription list on WhatsApp and get processed within minutes.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:+919955363840"
              className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-colors"
            >
              <Phone className="w-4 h-4 text-teal-400" />
              <span>Call +91 9955363840</span>
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=919955363840&text=Hello%20Niraj%20Medical%20Store"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleLinkClick('home')}>
              <div className="w-9 h-9 bg-teal-500 rounded-lg flex items-center justify-center text-white">
                <Pill className="w-5 h-5 transform -rotate-45" />
              </div>
              <span className="text-lg font-black text-white">Niraj Medical Store</span>
            </div>
            
            <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
              Your trusted licensed pharmacy on Khachiya Road in Tekari, Bihar. We supply 100% genuine medications, medical machinery, child nutrition formulas, and immediate first-aid aids under pristine clinical temperatures.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 rounded-lg text-[10px] font-bold text-teal-400">
              <ShieldCheck className="w-3.5 h-3.5" /> Licensed Drug Store: Bihar State Pharmacy Board
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs">
              {['home', 'about', 'services', 'gallery', 'testimonials', 'faq', 'contact'].map((tab) => (
                <li key={tab}>
                  <button 
                    onClick={() => handleLinkClick(tab as any)}
                    className="hover:text-white transition-colors flex items-center gap-1 hover:translate-x-0.5 transform transition-transform"
                  >
                    <ArrowRight className="w-3 h-3 text-teal-500" />
                    <span className="capitalize">{tab}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services categories */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">Medical Services</h4>
            <ul className="space-y-2.5 text-xs">
              {[
                'Prescription Medicines',
                'General Medicines (OTC)',
                'Health Supplements',
                'Baby Care Products',
                'Medical Diagnostics Devices',
                'Surgical Wound Dressings'
              ].map((serv, sIdx) => (
                <li key={sIdx}>
                  <button 
                    onClick={() => handleLinkClick('services')}
                    className="hover:text-white transition-colors flex items-center gap-1 hover:translate-x-0.5 transform transition-transform text-left"
                  >
                    <ArrowRight className="w-3 h-3 text-teal-500 shrink-0" />
                    <span>{serv}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Store Hours & Contact */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest">Store Hours & Address</h4>
            
            <div className="space-y-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4.5 h-4.5 text-teal-400 shrink-0" />
                <div>
                  <span className="text-white block font-semibold">Store Timing</span>
                  <p className="mt-0.5">8:00 AM - 10:00 PM<br />(Open Monday to Sunday)</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-white block font-semibold">Address Location</span>
                  <p className="mt-0.5">WRRV+V5G, Khachiya Rd, Tekari, Bihar 824236</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Medical Disclaimer Panel */}
      <div className="border-t border-slate-900 bg-slate-950/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left text-[10px] text-gray-600 leading-relaxed space-y-2">
          <p>
            <strong>Disclaimer:</strong> The medical products, description, dosage estimates and health awareness articles shown on this website are for informational and convenient store catalog lookup purposes only. They are not substitutes for professional medical diagnosis, advice, or treatment by a registered healthcare practitioner. Always consult your doctor before starting any self-medication course or diagnostic screening.
          </p>
          <p>
            Niraj Medical Store operates under standard licenses issued by the State Drug Control Department, Bihar. For scheduled drugs, we strictly mandate presenting a valid physical medical prescription at our counter.
          </p>
        </div>
      </div>

      {/* Copyright & Policy Links */}
      <div className="border-t border-slate-950 py-6 bg-black text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500">
          <p>© 2026 Niraj Medical Store. All rights reserved. Sourced & Packed with Trust.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <span className="hover:text-white cursor-pointer" onClick={() => handleLinkClick('faq')}>Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer" onClick={() => handleLinkClick('faq')}>Terms & Conditions</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer" onClick={() => handleLinkClick('faq')}>Store Guidelines</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
