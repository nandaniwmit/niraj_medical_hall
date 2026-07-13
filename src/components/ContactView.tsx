import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle, 
  MessageSquare,
  Building2,
  Calendar,
  AlertCircle
} from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API storage/email send
    setIsSubmitted(true);
    setTimeout(() => {
      // Clear form after delay
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 3000);
  };

  const workingHours = [
    { day: 'Monday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Tuesday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Wednesday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Thursday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Friday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Sunday', hours: '8:00 AM - 10:00 PM' }
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Page Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-8">
        <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
          Get In Touch
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          Contact Us & Location Directions
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          We are ready to assist you. Ask about medicine availability, place orders, or request vaccination timings.
        </p>
      </section>

      {/* Grid: Details on Left, Contact Form on Right */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Business Details & Hours */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Info Cards */}
            <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs space-y-6">
              <h3 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-teal-500" /> Niraj Medical Store
              </h3>

              <div className="space-y-4 text-xs text-gray-600 dark:text-gray-300">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/20 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-bold text-gray-950 dark:text-white block text-sm">Store Address</span>
                    <p className="mt-1">WRRV+V5G, Khachiya Rd, Tekari, Bihar 824236 (Opposite Hospital Entry Road)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-bold text-gray-950 dark:text-white block text-sm">Phone Numbers</span>
                    <p className="mt-1 flex flex-col">
                      <a href="tel:+919955363840" className="hover:underline font-semibold text-teal-600 dark:text-teal-400">+91-9955363840</a>
                      <a href="tel:+917488058774" className="hover:underline font-semibold text-teal-600 dark:text-teal-400">+91-7488058774</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-bold text-gray-950 dark:text-white block text-sm">Email Address</span>
                    <p className="mt-1">
                      <a href="mailto:nirajmedicalstore@gmail.com" className="hover:underline">nirajmedicalstore@gmail.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-xs text-left">
              <h4 className="text-sm font-black uppercase text-gray-400 tracking-wider mb-4 flex items-center gap-2">
                <Clock className="w-4.5 h-4.5 text-teal-500" /> Business Working Hours
              </h4>
              <div className="divide-y divide-gray-50 dark:divide-slate-800/80">
                {workingHours.map((work, wIdx) => (
                  <div key={wIdx} className="py-2.5 flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-700 dark:text-gray-300">{work.day}</span>
                    <span className="text-teal-600 dark:text-teal-400 font-extrabold">{work.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 p-8 bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-lg text-left">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight mb-2 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-teal-500" /> Quick Message Form
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
              Fill out this inquiry form. We review submissions hourly and will reach out to you via your phone or email.
            </p>

            <AnimatePresence>
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-6 bg-teal-50 dark:bg-teal-950/20 rounded-2xl border border-teal-100 dark:border-teal-900/40 text-center space-y-3"
                >
                  <div className="w-12 h-12 bg-teal-100 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-extrabold text-teal-800 dark:text-teal-300">Inquiry Sent Successfully!</h4>
                  <p className="text-xs text-teal-600 dark:text-teal-400 max-w-sm mx-auto">
                    Thank you for your message. Niraj Kumar or our desk team will get in touch with you shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-3 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form id="contact-inquiry-form" onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Anand Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-xs transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 9955363840"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-xs transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. anand@gmail.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-xs transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5">
                      Your Message or Medicine Query <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Specify your medicine requirements or ask any health question here..."
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-xs transition-all"
                    />
                  </div>

                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-100 dark:border-blue-900/30 flex gap-2">
                    <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-blue-800 dark:text-blue-300 leading-relaxed">
                      We protect your health details under strict privacy standards. We will never share your personal information with third parties.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-extrabold shadow-md shadow-teal-500/10 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry Form</span>
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Embedded interactive Google Map in Contact tab */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-96 rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-lg">
          <iframe 
            title="Interactive Google Map Directions"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.118227653245!2d84.8342343!3d24.936739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDU2JzEyLjMiTiA4NMKwNTAnMDMuMiJF!5e0!3m2!1sen!2sin!4v1720260000000!5m2!1sen!2sin" 
            className="w-full h-full border-0"
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
