import { useState, useMemo } from 'react';
import { 
  Pill, 
  Search, 
  MessageSquare, 
  Check, 
  Phone, 
  Sparkles, 
  Baby, 
  Heart, 
  Activity, 
  Scissors, 
  BriefcaseMedical, 
  ArrowRight,
  ShieldPlus,
  HelpCircle,
  FileText
} from 'lucide-react';
import { servicesData } from '../data/mockData';
import { ActiveTab, ServiceItem } from '../types';

interface ServicesViewProps {
  onOpenOrderModal: () => void;
  onSelectMedicineForOrder: (medName: string) => void;
}

export default function ServicesView({ onOpenOrderModal, onSelectMedicineForOrder }: ServicesViewProps) {
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const serviceCategories = ['All', 'Medicines', 'Wellness', 'Personal Care', 'Equipment', 'Surgical'];

  // Icon mapper helper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Pill':
        return <Pill className="w-6 h-6 text-teal-600 dark:text-teal-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-500" />;
      case 'ShieldPlus':
        return <ShieldPlus className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />;
      case 'Baby':
        return <Baby className="w-6 h-6 text-blue-500" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-red-500" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-purple-500" />;
      case 'Scissors':
        return <Scissors className="w-6 h-6 text-indigo-500" />;
      case 'BriefcaseMedical':
        return <BriefcaseMedical className="w-6 h-6 text-red-600 dark:text-red-400" />;
      default:
        return <Pill className="w-6 h-6 text-teal-600" />;
    }
  };

  const filteredServices = useMemo(() => {
    return servicesData.filter(service => {
      const matchesCategory = filterCategory === 'All' || service.category.toLowerCase() === filterCategory.toLowerCase();
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [filterCategory, searchQuery]);

  return (
    <div className="space-y-12 pb-12">
      {/* Services Title Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-8">
        <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
          Comprehensive Care
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          Our Services & Specialties
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          We are more than just a drug counter. Explore the complete range of healthcare solutions, medical tools, and infant products stocked at our Tekari store.
        </p>
      </section>

      {/* Interactive Filters and Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Filters tabs */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto justify-start">
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  filterCategory === cat 
                    ? 'bg-teal-500 text-white shadow-sm' 
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar inside services */}
          <div className="relative w-full md:w-72 shrink-0">
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-gray-900 dark:text-white"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs hover:shadow-md transition-all text-left flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-slate-800 flex items-center justify-center">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 px-2.5 py-0.5 rounded-sm">
                    {service.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-black text-gray-900 dark:text-white">
                    {service.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Sub Bullet Details */}
                {service.details && (
                  <div className="pt-3 border-t border-gray-50 dark:border-slate-800/60 space-y-2">
                    <span className="text-[10px] text-gray-400 uppercase font-black tracking-wider block">What We Offer:</span>
                    <ul className="space-y-1.5">
                      {service.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs text-gray-600 dark:text-gray-300">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Inquiry Shortcut Button */}
              <div className="pt-6 mt-6 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => onSelectMedicineForOrder(`Inquiry for ${service.title}`)}
                  className="w-full py-2.5 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/20 dark:hover:bg-teal-950/40 text-teal-700 dark:text-teal-400 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send WhatsApp Inquiry</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="py-16 text-center">
            <HelpCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <p className="text-sm font-bold text-gray-700 dark:text-gray-300">No Services Found Match your query</p>
            <p className="text-xs text-gray-400 mt-1">Please try modifying your keywords or clear your filters.</p>
          </div>
        )}
      </section>

      {/* Safety and storage disclaimer section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-teal-50/50 dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-teal-100/40 dark:border-slate-800 text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">
              Strict Adherence to FDA & Pharmacopoeia Standards
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              Every pharmaceutical product, infant food, or surgical item is tracked with batch numbers, manufacturing dates, and strict expiry validations. We completely prohibit selling expired items and maintain rigorous records of all schedules of medicines.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col sm:flex-row gap-3 md:justify-end">
            <a
              href="tel:+919955363840"
              className="px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-black text-center shadow-md transition-all"
            >
              Emergency Contact
            </a>
            <button
              onClick={onOpenOrderModal}
              className="px-5 py-3 rounded-xl border border-gray-200 dark:border-slate-700 text-xs font-bold text-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all"
            >
              Submit Prescription
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
