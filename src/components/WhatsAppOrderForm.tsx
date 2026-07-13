import React, { useState, useRef, DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  Phone, 
  Upload, 
  FileText, 
  Calendar, 
  CheckCircle, 
  AlertCircle,
  FileCheck,
  Building2,
  MapPin,
  Clock,
  User,
  ShoppingBag
} from 'lucide-react';

interface WhatsAppOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WhatsAppOrderForm({ isOpen, onClose }: WhatsAppOrderFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    medicines: '',
    message: '',
    deliveryTime: 'Anytime (8 AM - 10 PM)'
  });

  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/') || file.type === 'application/pdf') {
        setPrescriptionFile(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setPrescriptionFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const removeFile = () => {
    setPrescriptionFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp pre-filled text
    const hasPrescription = prescriptionFile ? 'Yes (Attached & Ready)' : 'No';
    const messageText = `Hello Niraj Medical Store,

*NEW MEDICINE ORDER & INQUIRY*

👤 *Customer Name:* ${formData.name}
📱 *Phone:* ${formData.mobile}
📧 *Email:* ${formData.email || 'N/A'}
📍 *Delivery Address:* ${formData.address}
⏰ *Preferred Delivery:* ${formData.deliveryTime}

💊 *Medicines Required:*
${formData.medicines}

📎 *Prescription Attached:* ${hasPrescription}
💬 *Additional Message:* ${formData.message || 'None'}`;

    // Format WhatsApp Link
    // Target Phone: +919955363840
    const whatsappUrl = `https://api.whatsapp.com/send?phone=919955363840&text=${encodeURIComponent(messageText)}`;
    
    // Trigger success simulation panel
    setIsSuccess(true);
    
    // After 1 second, open WhatsApp tab
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      mobile: '',
      email: '',
      address: '',
      medicines: '',
      message: '',
      deliveryTime: 'Anytime (8 AM - 10 PM)'
    });
    setPrescriptionFile(null);
    setIsSuccess(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-800 max-h-[90vh] flex flex-col z-10"
          >
            {/* Modal Header */}
            <div className="p-5 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-slate-950 dark:to-slate-900">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-teal-500 rounded-lg flex items-center justify-center text-white">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
                    WhatsApp Order Form
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Fast processing & home delivery within Tekari
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Modal Body / Scrollable Form */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-teal-100 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 rounded-full flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                    Connecting to WhatsApp...
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                    We are compiling your details and opening WhatsApp. Please click "Send" in WhatsApp to submit your order to Niraj Medical Store.
                  </p>
                  <div className="pt-6 flex justify-center gap-3">
                    <button
                      onClick={resetForm}
                      className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800"
                    >
                      New Order
                    </button>
                    <button
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-sm font-bold shadow-sm"
                    >
                      Close Window
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form id="whatsapp-prescription-form" onSubmit={handleSubmit} className="space-y-5">
                  {/* Personal details grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-teal-500" /> Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-teal-500" /> Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="mobile"
                        required
                        value={formData.mobile}
                        onChange={handleInputChange}
                        placeholder="e.g. 9955363840"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-teal-500" /> Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. customer@gmail.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-sm transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-teal-500" /> Preferred Delivery Time
                      </label>
                      <select
                        name="deliveryTime"
                        value={formData.deliveryTime}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-sm transition-all"
                      >
                        <option>Anytime (8 AM - 10 PM)</option>
                        <option>Morning (8 AM - 12 PM)</option>
                        <option>Afternoon (12 PM - 4 PM)</option>
                        <option>Evening (4 PM - 8 PM)</option>
                        <option>Night (8 PM - 10 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-teal-500" /> Complete Delivery Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="e.g. Khachiya Road, near Hospital Gate, Tekari, Bihar"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-sm transition-all"
                    />
                  </div>

                  {/* Medicines Required */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <ShoppingBag className="w-3.5 h-3.5 text-teal-500" /> Medicine Names & Quantities <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="medicines"
                      required
                      rows={3}
                      value={formData.medicines}
                      onChange={handleInputChange}
                      placeholder="List the medicines and quantity needed. E.g.&#10;1. Dolo 650mg - 2 strips&#10;2. Pantocid 40mg - 1 strip&#10;3. Becosules - 10 capsules"
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 focus:outline-none text-sm transition-all"
                    />
                  </div>

                  {/* Prescription Uploader (Drag-and-Drop) */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider mb-2">
                      Upload Prescription (Image/PDF)
                    </label>
                    
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-5 text-center transition-all cursor-pointer ${
                        prescriptionFile 
                          ? 'border-teal-400 bg-teal-50/20 dark:bg-teal-950/10' 
                          : isDragging 
                            ? 'border-teal-500 bg-teal-50 dark:bg-slate-800' 
                            : 'border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600 bg-gray-50/50 dark:bg-slate-800/30'
                      }`}
                      onClick={triggerFileSelect}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*,application/pdf"
                        className="hidden"
                      />
                      
                      {prescriptionFile ? (
                        <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-3 rounded-lg border border-teal-100 dark:border-slate-700 max-w-md mx-auto" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center gap-2.5 text-left">
                            <div className="w-10 h-10 bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 rounded-lg flex items-center justify-center">
                              <FileCheck className="w-5 h-5" />
                            </div>
                            <div className="truncate max-w-[200px] sm:max-w-[260px]">
                              <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                                {prescriptionFile.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {(prescriptionFile.size / 1024).toFixed(1)} KB
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={removeFile}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="w-8 h-8 text-teal-500 mx-auto animate-bounce" />
                          <p className="text-sm font-bold text-gray-700 dark:text-gray-300">
                            Drag & drop your doctor's prescription here
                          </p>
                          <p className="text-xs text-gray-400">
                            Or <span className="text-teal-500 underline font-semibold">browse files</span> from your device
                          </p>
                          <p className="text-[10px] text-gray-400">
                            Accepted: JPEG, PNG, PDF up to 5MB
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Note block */}
                  <div className="p-3.5 bg-yellow-50 dark:bg-yellow-950/20 rounded-xl border border-yellow-100 dark:border-yellow-900/30 flex gap-2.5">
                    <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-800 dark:text-yellow-300 leading-relaxed">
                      <strong>Prescription Note:</strong> For controlled medications (Schedule H/H1), please keep the physical paper prescription ready for verification during pickup/delivery.
                    </p>
                  </div>

                  {/* Submit and Direct Call Buttons */}
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href="tel:+919955363840"
                      className="flex items-center justify-center gap-2 py-3 border border-gray-200 dark:border-slate-700 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all"
                    >
                      <Phone className="w-4 h-4 text-teal-500" />
                      <span>Or Call: +91 9955363840</span>
                    </a>
                    
                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-extrabold shadow-md shadow-teal-500/10 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Order via WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
