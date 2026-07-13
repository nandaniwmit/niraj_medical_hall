import React, { useState, useMemo } from 'react';
import { 
  Pill, 
  Search, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Check, 
  ArrowRight, 
  Plus, 
  Minus, 
  Clock, 
  ShieldCheck, 
  UserCheck, 
  DollarSign, 
  Zap, 
  ChevronDown, 
  Star, 
  HeartHandshake, 
  FileText, 
  Copy, 
  AlertTriangle,
  Gift,
  HelpCircle,
  Building2,
  AlertCircle
} from 'lucide-react';
import { 
  servicesData, 
  categoriesData, 
  testimonialsData, 
  faqData, 
  offersData, 
  sampleMedicines, 
  healthTipsData 
} from '../data/mockData';
import { ActiveTab, MedicineSearchItem, HealthTip } from '../types';

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenOrderModal: () => void;
  onSelectMedicineForOrder: (medName: string) => void;
  onSelectBlogForReading: (blog: HealthTip) => void;
}

export default function HomeView({ 
  setActiveTab, 
  onOpenOrderModal, 
  onSelectMedicineForOrder,
  onSelectBlogForReading
}: HomeViewProps) {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MedicineSearchItem[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // FAQ state
  const [selectedFaqCat, setSelectedFaqCat] = useState('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq1');

  // Copy offer state
  const [copiedOfferId, setCopiedOfferId] = useState<string | null>(null);

  // Quick inquiry state
  const [inquiryText, setInquiryText] = useState('');

  // Handle live medicine search
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim().length > 1) {
      const filtered = sampleMedicines.filter(med => 
        med.name.toLowerCase().includes(query.toLowerCase()) || 
        med.category.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
      setShowSuggestions(true);
    } else {
      setSearchResults([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (med: MedicineSearchItem) => {
    setSearchQuery(med.name);
    setSearchResults([med]);
    setShowSuggestions(false);
  };

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedOfferId(id);
    setTimeout(() => setCopiedOfferId(null), 2000);
  };

  // Filter FAQs
  const faqCategories = ['All', 'Medicines', 'Orders', 'Store', 'Equipment'];
  const filteredFAQs = useMemo(() => {
    if (selectedFaqCat === 'All') return faqData;
    return faqData.filter(faq => faq.category.toLowerCase() === selectedFaqCat.toLowerCase());
  }, [selectedFaqCat]);

  return (
    <div className="space-y-20 pb-12">
      {/* 1. HERO SECTION & INTEGRATED LIVE SEARCH */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white to-blue-50/50 dark:from-slate-900 dark:to-slate-950 py-16 lg:py-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Branding text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2 shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Open Now • Tekari, Bihar (100% Licensed)
              </div>
              
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                Niraj Medical Store
              </h2>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                Your Trusted <span className="text-teal-500">Pharmacy</span> in Tekari
              </h3>
              
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed">
                Providing verified prescription medicines, general healthcare supplements, digital diagnostics, baby products, personal care, and emergency medical essentials. Sourced directly, stored meticulously, and served with Care.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  onClick={onOpenOrderModal}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
                >
                  <MessageSquare className="w-4.5 h-4.5" />
                  <span>WhatsApp Order Now</span>
                </button>
                
                <a
                  href="tel:+919955363840"
                  className="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-700/80 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-xs"
                >
                  <Phone className="w-4.5 h-4.5 text-teal-500" />
                  <span>Call support desk</span>
                </a>

                <a
                  href="https://maps.google.com/?q=WRRV+V5G+Khachiya+Rd+Tekari+Bihar+824236"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700/80 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-xs"
                >
                  <MapPin className="w-4.5 h-4.5 text-emerald-500" />
                  <span>Get Directions</span>
                </a>
              </div>

              {/* Trust markers */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-gray-100 dark:border-slate-800 max-w-lg">
                <div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white">100%</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Genuine Medicines</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white">14+</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Main Categories</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-gray-900 dark:text-white">5k+</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Happy Locals</p>
                </div>
              </div>
            </div>

            {/* Right Column: Live Medicine Availability Search Widget */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xl relative">
              <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-teal-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Live Stock Check
              </div>

              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
                <Pill className="w-5 h-5 text-teal-500" /> Find Medicine Availability
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                Search our real-time database for tablets, syrups, insulin, diagnostic equipment, and child care stocks.
              </p>

              {/* Search Bar Input */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Type medicine name (e.g. Dolo, Pantocid, Omron)..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => setShowSuggestions(searchQuery.length > 1)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-gray-900 dark:text-white transition-all"
                />
                <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
                
                {/* Search Autocomplete Box */}
                {showSuggestions && searchResults.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl shadow-xl z-20 max-h-64 overflow-y-auto divide-y divide-gray-50 dark:divide-slate-800">
                    {searchResults.map((med) => (
                      <div
                        key={med.id}
                        onClick={() => handleSelectSuggestion(med)}
                        className="p-3 text-left hover:bg-gray-50 dark:hover:bg-slate-800/80 cursor-pointer transition-colors"
                      >
                        <div className="flex justify-between items-start">
                          <p className="text-sm font-bold text-gray-900 dark:text-white">{med.name}</p>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            med.availability === 'In Stock' ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400' : 'bg-amber-50 text-amber-600'
                          }`}>
                            {med.availability}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-400 mt-0.5">{med.category} • {med.manufacturer}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Searched item display detail */}
              <div className="mt-5 space-y-4">
                {searchQuery.trim().length > 0 && searchResults.length === 1 ? (
                  <div className="p-4 bg-teal-50/40 dark:bg-slate-800/40 rounded-2xl border border-teal-100/40 dark:border-slate-700 text-left space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                        {searchResults[0].category}
                      </span>
                      {searchResults[0].requiresPrescription && (
                        <span className="text-[10px] font-black bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-sm uppercase tracking-wide">
                          Prescription Needed
                        </span>
                      )}
                    </div>
                    
                    <h5 className="text-base font-extrabold text-gray-900 dark:text-white">
                      {searchResults[0].name}
                    </h5>

                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {searchResults[0].description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-xs border-t border-gray-100 dark:border-slate-700/50 pt-2.5">
                      <div>
                        <span className="text-gray-400 block">Manufacturer</span>
                        <span className="font-bold text-gray-700 dark:text-gray-300">{searchResults[0].manufacturer}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block">Estimated Price</span>
                        <span className="font-bold text-teal-600 dark:text-teal-400">{searchResults[0].priceEstimate || 'Contact desk'}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectMedicineForOrder(searchResults[0].name)}
                      className="w-full mt-2 py-2.5 bg-teal-500 hover:bg-teal-600 text-white text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Order This Medicine via WhatsApp</span>
                    </button>
                  </div>
                ) : searchQuery.trim().length > 0 && searchResults.length === 0 ? (
                  <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-slate-700 text-left text-center py-6">
                    <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      Medicine Not listed in Quick Database
                    </p>
                    <p className="text-[11px] text-gray-400 mt-1 max-w-xs mx-auto">
                      Don't worry! We stock thousands of items. Simply submit a quick inquiry below and we will check our stock immediately.
                    </p>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-slate-700 text-left space-y-3">
                    <span className="text-[10px] font-black bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Quick Availability Tips
                    </span>
                    <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-2 list-disc list-inside">
                      <li>We stock popular brands (Cipla, Abbott, Lupin, Sun Pharma).</li>
                      <li>Cold-chain items (Insulin, Vaccines) are always stored safely.</li>
                      <li>Provide a clear photo of the prescription for smooth order validation.</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Quick Inquiry Form */}
              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-slate-800">
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200 text-left mb-2">
                  Have a specific question? Ask us directly:
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inquiryText}
                    onChange={(e) => setInquiryText(e.target.value)}
                    placeholder="Enter medicine name or question..."
                    className="flex-1 px-3 py-2 text-xs rounded-lg bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:outline-none"
                  />
                  <button
                    onClick={() => {
                      if (inquiryText.trim()) {
                        onSelectMedicineForOrder(inquiryText);
                        setInquiryText('');
                      }
                    }}
                    className="px-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shrink-0"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EMERGENCY BANNER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-600 via-red-500 to-amber-600 rounded-3xl p-6 sm:p-8 text-white text-left shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-700 rounded-full text-xs font-bold uppercase tracking-wider">
              <AlertCircle className="w-4 h-4" /> 24/7 Support Available
            </div>
            <h4 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">
              Need Urgent Medicines Late at Night?
            </h4>
            <p className="text-sm text-red-50 leading-relaxed">
              We understand emergencies don't announce themselves. If you have an urgent prescription or need vaccine/insulin arrangements, call our emergency help line directly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full md:w-auto">
            <a
              href="tel:+919955363840"
              className="flex items-center justify-center gap-2 bg-white text-red-600 hover:bg-red-50 font-black px-6 py-3.5 rounded-xl transition-all shadow-md text-sm w-full sm:w-auto"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 9955363840</span>
            </a>
            <button
              onClick={onOpenOrderModal}
              className="flex items-center justify-center gap-2 bg-red-800 hover:bg-red-900 text-white font-bold px-6 py-3.5 rounded-xl transition-all text-sm w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. OFFERS & DISCOUNTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 rounded-full text-xs font-bold uppercase">
            <Gift className="w-3.5 h-3.5" /> Special Promotions
          </div>
          <h3 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Exclusive Deals & Healthcare Savings
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Niraj Medical Store believes in affordable healthcare. Enjoy flat discount vouchers on your next medical supply purchases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offersData.map((offer) => (
            <div 
              key={offer.id}
              className="p-6 bg-gradient-to-br from-white to-gray-50/50 dark:from-slate-900 dark:to-slate-950 rounded-2xl border border-gray-100 dark:border-slate-800/80 shadow-md relative overflow-hidden flex flex-col justify-between text-left"
            >
              {/* Badge */}
              <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase">
                {offer.discount}
              </div>

              <div className="space-y-2.5">
                <div className="w-10 h-10 bg-teal-100 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 rounded-xl flex items-center justify-center">
                  <Gift className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">
                  {offer.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {offer.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                <div className="text-left">
                  <span className="text-[10px] text-gray-400 uppercase block font-bold">Coupon Code</span>
                  <span className="font-mono text-sm font-black text-teal-600 dark:text-teal-400">{offer.code}</span>
                </div>

                <button
                  onClick={() => handleCopyCode(offer.id, offer.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    copiedOfferId === offer.id 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-teal-50 dark:hover:bg-teal-950/20 hover:text-teal-600'
                  }`}
                >
                  {copiedOfferId === offer.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedOfferId === offer.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
            Our Commitments
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Why Choose Niraj Medical Store?
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            A trusted pillar of healthcare in Tekari, combining verified medicine batches, professional care, and unmatched convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: '100% Genuine Medicines',
              desc: 'Direct distribution channels and official manufacturer audits for zero spurious medication risk.',
              icon: ShieldCheck,
              color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/30'
            },
            {
              title: 'Experienced Staff',
              desc: 'Qualified pharmacists who double-check prescriptions, dosage instructions, and storage schedules.',
              icon: UserCheck,
              color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30'
            },
            {
              title: 'Affordable Pricing',
              desc: 'Transparent MRP pricing, monthly seasonal discounts, and support for generic formulations.',
              icon: DollarSign,
              color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
            },
            {
              title: 'Super-Fast Service',
              desc: 'No more standing in queues. Packaged prescription bags ready beforehand via WhatsApp confirmation.',
              icon: Zap,
              color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30'
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all text-left space-y-4"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">
                {item.title}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div className="text-left space-y-2">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
              Comprehensive Pharmacy
            </span>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-none">
              Featured Healthcare Categories
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Sourced under optimal storage climates to preserve medical efficacy.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('services')}
            className="flex items-center gap-1.5 text-sm font-bold text-teal-600 dark:text-teal-400 hover:underline shrink-0"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoriesData.map((cat) => (
            <div
              key={cat.id}
              className="p-5 bg-gradient-to-b from-white to-gray-50/50 dark:from-slate-900 dark:to-slate-950 rounded-2xl border border-gray-100 dark:border-slate-800/80 hover:border-teal-500/20 text-left transition-all hover:shadow-xs group"
            >
              <div className="flex items-start justify-between">
                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase">{cat.count || 'Available'}</span>
                <Pill className="w-5 h-5 text-gray-300 group-hover:text-teal-500 transition-colors" />
              </div>
              <h4 className="text-base font-extrabold text-gray-900 dark:text-white mt-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {cat.name}
              </h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                {cat.description}
              </p>
              
              {cat.popularItems && (
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-slate-800/80 flex flex-wrap gap-1">
                  {cat.popularItems.slice(0, 2).map((pop, pIdx) => (
                    <span key={pIdx} className="text-[9px] bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400 px-1.5 py-0.5 rounded-sm">
                      {pop}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. WORKING PROCESS */}
      <section className="bg-gray-50 dark:bg-slate-900/30 py-16 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
              Seamless Ordering
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
              Our 4-Step Working Process
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Skip long wait times. See how easily we handle your order requirements on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {[
              {
                step: '01',
                title: 'Share Prescription',
                desc: 'Upload a clear photograph of your prescription via our website form or send it to us on WhatsApp.',
                color: 'from-teal-500 to-emerald-500'
              },
              {
                step: '02',
                title: 'Pharmacist Audit',
                desc: 'Our registered pharmacists review the medicines, check exact batch stock, and verify expiration safety.',
                color: 'from-teal-500 to-teal-600'
              },
              {
                step: '03',
                title: 'Confirm & Pack',
                desc: 'We send you a detailed receipt with discounted rates. Upon approval, we package it neatly.',
                color: 'from-blue-500 to-indigo-500'
              },
              {
                step: '04',
                title: 'Delivery or Pickup',
                desc: 'Get medicines safely delivered to your doorstep in Tekari or keep them ready for a swift pick-up.',
                color: 'from-emerald-500 to-teal-500'
              }
            ].map((proc, pIdx) => (
              <div key={pIdx} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs text-left relative">
                <span className={`absolute top-4 right-6 text-3xl font-black bg-gradient-to-r ${proc.color} bg-clip-text text-transparent`}>
                  {proc.step}
                </span>
                <h4 className="text-lg font-extrabold text-gray-900 dark:text-white mt-4">
                  {proc.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
                  {proc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LATEST HEALTH TIPS & BLOGS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div className="text-left space-y-2">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
              Health Awareness
            </span>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-none">
              Latest Health & Safety Tips
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Simple advice curated by our healthcare desk for healthy living.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('about')}
            className="flex items-center gap-1.5 text-sm font-bold text-teal-600 dark:text-teal-400 hover:underline shrink-0"
          >
            <span>Learn About Our Store</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {healthTipsData.map((tip) => (
            <div 
              key={tip.id}
              onClick={() => onSelectBlogForReading(tip)}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-teal-500/20 transition-all text-left flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={tip.imageUrl} 
                    alt={tip.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 left-3 bg-teal-500 text-white text-[10px] font-black px-2.5 py-1 rounded-sm uppercase">
                    {tip.category}
                  </span>
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold">
                    <span>{tip.date}</span>
                    <span>•</span>
                    <span>{tip.readTime}</span>
                  </div>
                  <h4 className="text-base font-extrabold text-gray-900 dark:text-white group-hover:text-teal-500 transition-colors">
                    {tip.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                    {tip.excerpt}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0 flex items-center justify-between text-xs font-bold text-teal-600 dark:text-teal-400">
                <span>By {tip.author}</span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
            Reviews
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            What Our Customers Say
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Read verified reviews from local residents, healthcare experts, and teachers in Tekari who count on us.
          </p>
        </div>

        {/* Testimonials Masonry or Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((test) => (
            <div 
              key={test.id}
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs text-left flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex gap-0.5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs italic text-gray-600 dark:text-gray-300 leading-relaxed">
                  "{test.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-slate-800">
                <img 
                  src={test.avatarUrl} 
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-teal-100"
                />
                <div>
                  <h5 className="text-xs font-black text-gray-900 dark:text-white flex items-center gap-1">
                    {test.name}
                    {test.verified && (
                      <span className="text-[9px] bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 px-1.5 py-0.2 rounded-sm font-bold">
                        Verified
                      </span>
                    )}
                  </h5>
                  <p className="text-[10px] text-gray-400">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. INTERACTIVE FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
            FAQ Help Desk
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Find answers to common questions about our prescription rules, WhatsApp orders, delivery options, and storage systems.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFaqCat(cat)}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${
                selectedFaqCat === cat 
                  ? 'bg-teal-500 text-white shadow-sm' 
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFAQs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs overflow-hidden transition-all text-left"
              >
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors text-sm"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${isOpen ? 'transform rotate-180 text-teal-500' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-50 dark:border-slate-800/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. GOOGLE MAP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm text-left">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1 bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400 px-3 py-1 rounded-full text-xs font-bold">
                <MapPin className="w-3.5 h-3.5" /> Visit Our Store
              </div>
              <h4 className="text-2xl font-black text-gray-900 dark:text-white">
                Located in the Heart of Tekari
              </h4>
              
              <div className="space-y-3 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  <strong>Address:</strong><br />
                  WRRV+V5G, Khachiya Rd, Tekari, Bihar 824236 (Opposite Hospital Entry Road)
                </p>
                <p>
                  <strong>Convenient Landmarks:</strong><br />
                  Easily accessible from Tekari Bazar Road. Sits near major pediatric clinics and medical diagnostics.
                </p>
                <p>
                  <strong>Call support:</strong><br />
                  +91-9955363840, +91-7488058774
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=WRRV+V5G+Khachiya+Rd+Tekari+Bihar+824236"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-md text-xs"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            {/* Map iframe embed representation */}
            <div className="lg:col-span-2 h-72 sm:h-96 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-inner">
              <iframe 
                title="Niraj Medical Store Google Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.118227653245!2d84.8342343!3d24.936739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU2JzEyLjMiTiA4NMKwNTAnMDMuMiJF!5e0!3m2!1sen!2sin!4v1720260000000!5m2!1sen!2sin" 
                className="w-full h-full border-0"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
