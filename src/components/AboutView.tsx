import { motion } from 'motion/react';
import { 
  Building2, 
  Target, 
  Eye, 
  Award, 
  Heart, 
  ShieldCheck, 
  History, 
  Users, 
  UserCheck, 
  MessageSquare, 
  Phone 
} from 'lucide-react';

interface AboutViewProps {
  onOpenOrderModal: () => void;
}

export default function AboutView({ onOpenOrderModal }: AboutViewProps) {
  const milestones = [
    {
      year: '2018',
      title: 'Store Founded',
      desc: 'Niraj Medical Store was launched on Khachiya Road in Tekari with a basic stock of daily medicines to serve nearby clinics.'
    },
    {
      year: '2020',
      title: 'Pandemic Response Support',
      desc: 'Remained open 24/7 to supply surgical masks, sanitizers, and emergency oxygen monitors, earning immense community trust.'
    },
    {
      year: '2022',
      title: 'Cold-Chain Refrigeration Setup',
      desc: 'Installed dedicated power-backed refrigerators to store sensitive vaccines, life-saving insulin, and critical pediatric syrups.'
    },
    {
      year: '2024',
      title: 'WhatsApp Ordering Launch',
      desc: 'Introduced prescription sharing and order packaging on WhatsApp, helping elderly customers skip store queues.'
    },
    {
      year: '2026',
      title: 'Digital Catalog & Diagnostics',
      desc: 'Expanded into high-quality digital diagnostics (BP devices, blood glucometers) and established direct distributor partnerships.'
    }
  ];

  const values = [
    {
      title: '100% Genuine Guarantee',
      desc: 'We strictly reject any grey-market drugs. Every batch is purchased with official taxation invoices from certified national distributors.',
      icon: ShieldCheck,
      color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/20'
    },
    {
      title: 'Hygienic Storage Climates',
      desc: 'Medicines lose potency if kept in hot environments. We maintain proper ventilation and refrigeration so your pills stay highly active.',
      icon: Building2,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/20'
    },
    {
      title: 'Empathy & Patient First',
      desc: 'We do not treat healthcare as mere trading. Our desk personnel patiently explain the dosage, timing, and diet restrictions for every prescription.',
      icon: Heart,
      color: 'text-red-600 bg-red-50 dark:bg-red-950/20'
    },
    {
      title: 'Affordable Rates',
      desc: 'By cutting out middlemen, we pass maximum benefit discounts back to our patients, easing the financial load of monthly chronic treatments.',
      icon: Award,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20'
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Page Title Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-8">
        <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
          Get To Know Us
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          Our Story, Mission & Values
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Providing high-grade healthcare, reliable prescriptions, and friendly support to the families of Tekari, Bihar.
        </p>
      </section>

      {/* Main Story & Owner message split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Store visual and Story text */}
          <div className="space-y-6 text-left">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
              The Journey of Niraj Medical Store
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              Founded in 2018 in Tekari, Bihar, Niraj Medical Store was born out of a simple, powerful vision: <em>every local resident should have direct, immediate access to authentic, licensed medicines without travelling long distances to major cities.</em>
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              In a region where high-quality pharmacy storage and verified distributors are crucial, we established high standards. We introduced proper storage cabinets, computerized invoices, and structured checks to eliminate any counterfeit drugs. Today, we are proud to be recognized as a leading, highly trusted healthcare provider in the Tekari region.
            </p>

            {/* Mission & Vision split card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 bg-gradient-to-br from-teal-50/50 to-white dark:from-slate-900 dark:to-slate-950 rounded-2xl border border-teal-100/30 dark:border-slate-800 space-y-2">
                <div className="w-8 h-8 bg-teal-500 text-white rounded-lg flex items-center justify-center">
                  <Target className="w-4.5 h-4.5" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Our Mission</h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                  To supply 100% genuine medical products, vitamins, diagnostics, and personal hygiene essentials at fair rates, helping our community live healthier lives.
                </p>
              </div>

              <div className="p-5 bg-gradient-to-br from-blue-50/50 to-white dark:from-slate-900 dark:to-slate-950 rounded-2xl border border-blue-100/30 dark:border-slate-800 space-y-2">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center">
                  <Eye className="w-4.5 h-4.5" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Our Vision</h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                  To expand our prompt, reliable services to every corner of Tekari and Gaya, becoming a model local digital-pharmacy that places patient wellbeing first.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Owner's Message Card */}
          <div className="p-8 bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-950 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-lg text-left space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full transform translate-x-8 -translate-y-8" />
            
            <div className="flex items-center gap-4">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
                alt="Niraj Kumar"
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-full object-cover border-2 border-teal-500"
              />
              <div>
                <h4 className="text-base font-black text-gray-900 dark:text-white">Niraj Kumar</h4>
                <p className="text-xs text-teal-600 dark:text-teal-400 font-bold">Founder & Chief Pharmacist</p>
                <p className="text-[10px] text-gray-400">Niraj Medical Store, Tekari</p>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-5xl font-serif text-teal-300 dark:text-teal-800 leading-none block">“</span>
              <p className="text-xs italic text-gray-600 dark:text-gray-300 leading-relaxed -mt-4">
                "When I started this medical store in Tekari, my main concern was the frequency with which patients had to travel or settle for substitute brands because their vital prescription drugs were unavailable. We worked extremely hard to build partnerships directly with the authentic distributors of Cipla, Lupin, Sun Pharma and Abbott."
              </p>
              <p className="text-xs italic text-gray-600 dark:text-gray-300 leading-relaxed">
                "Whether it is an ordinary paracetamol tablet or a critical daily insulin vial, we ensure that you receive exactly what the doctor prescribed, stored in pristine clinical conditions. We are deeply grateful to Tekari for making us their trusted healthcare home."
              </p>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex flex-wrap gap-2">
              <a
                href="tel:+919955363840"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Owner Directly</span>
              </a>
              <button
                onClick={onOpenOrderModal}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-700 text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 font-bold transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 text-teal-500" />
                <span>Submit Prescription</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-gray-50 dark:bg-slate-900/40 py-16 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Our Pillars of Trust & Quality
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              The four foundational values that govern every single transaction and interaction at our counter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <div 
                key={idx}
                className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs text-left space-y-4"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${val.color}`}>
                  <val.icon className="w-6 h-6" />
                </div>
                <h4 className="text-base font-extrabold text-gray-900 dark:text-white">
                  {val.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1 bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400 px-3 py-1 rounded-full text-xs font-bold">
            <History className="w-4 h-4" /> Timeline History
          </span>
          <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Our Key Milestones
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            How we grew from a small neighborhood chemist to a fully-equipped modern healthcare store in Tekari.
          </p>
        </div>

        {/* Timeline representation */}
        <div className="relative border-l-2 border-teal-200 dark:border-slate-800 pl-6 ml-4 space-y-8 text-left">
          {milestones.map((mil, idx) => (
            <div key={idx} className="relative group">
              {/* Dot indicator */}
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-teal-500 border-4 border-white dark:border-slate-950 group-hover:scale-125 transition-transform" />
              
              <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs space-y-1.5 hover:shadow-md transition-all">
                <span className="text-xs font-black text-teal-600 dark:text-teal-400 tracking-wider">
                  {mil.year}
                </span>
                <h4 className="text-base font-extrabold text-gray-900 dark:text-white">
                  {mil.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {mil.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
