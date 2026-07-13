import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Eye, 
  Grid, 
  Tag, 
  MapPin, 
  Pill,
  ShoppingBag,
  Heart
} from 'lucide-react';
import { galleryImages } from '../data/mockData';
import { GalleryImage } from '../types';

export default function GalleryView() {
  const [filterCat, setFilterCat] = useState<'all' | 'store' | 'products' | 'equipment' | 'customers'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'store', label: 'Store Front & Shelves' },
    { id: 'products', label: 'Medicines & Wellness' },
    { id: 'equipment', label: 'Medical Equipment' },
    { id: 'customers', label: 'Customer Moments' }
  ];

  const filteredImages = useMemo(() => {
    if (filterCat === 'all') return galleryImages;
    return galleryImages.filter(img => img.category === filterCat);
  }, [filterCat]);

  const openLightbox = (image: GalleryImage) => {
    // Find index of image in the current filtered list
    const index = filteredImages.findIndex(img => img.id === image.id);
    if (index !== -1) {
      setLightboxIndex(index);
      setZoomScale(1); // Reset zoom
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
      setZoomScale(1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && lightboxIndex < filteredImages.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
      setZoomScale(1);
    }
  };

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.max(prev - 0.25, 1));
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Gallery Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-8">
        <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/30 px-3 py-1 rounded-full">
          Virtual Tour
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
          Our Store Gallery
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Take a look inside Niraj Medical Store. We maintain highly clean, organized and refrigerated environments for verified medical batches.
        </p>
      </section>

      {/* Categories filter tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCat(cat.id as any)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                filterCat === cat.id 
                  ? 'bg-teal-500 text-white shadow-sm' 
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Image Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((image) => (
            <div 
              key={image.id}
              onClick={() => openLightbox(image)}
              className="break-inside-avoid bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-800/80 shadow-xs hover:shadow-md transition-all cursor-pointer group relative"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={image.url} 
                  alt={image.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-10 h-10 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                    <Eye className="w-5 h-5 animate-pulse" />
                  </div>
                </div>
              </div>

              <div className="p-5 text-left space-y-1.5">
                <div className="flex items-center gap-1.5 text-[9px] font-black text-teal-600 dark:text-teal-400 uppercase">
                  <Tag className="w-3 h-3" />
                  <span>{image.category === 'store' ? 'Store Front & Interior' : image.category}</span>
                </div>
                <h4 className="text-sm font-extrabold text-gray-900 dark:text-white">
                  {image.title}
                </h4>
                <p className="text-xs text-gray-400 dark:text-gray-400">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4 select-none">
            
            {/* Lightbox Header Controls */}
            <div className="flex items-center justify-between text-white p-4">
              <div className="text-left">
                <p className="text-xs text-teal-400 font-bold uppercase tracking-wider">
                  {filteredImages[lightboxIndex].category.toUpperCase()}
                </p>
                <h4 className="text-base sm:text-lg font-black truncate max-w-xs sm:max-w-md">
                  {filteredImages[lightboxIndex].title}
                </h4>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5">
                <button
                  onClick={handleZoomOut}
                  disabled={zoomScale === 1}
                  className="p-2.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white disabled:opacity-30 transition-all"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-5 h-5" />
                </button>
                <button
                  onClick={handleZoomIn}
                  disabled={zoomScale >= 2.5}
                  className="p-2.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white disabled:opacity-30 transition-all"
                  title="Zoom In"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button
                  onClick={closeLightbox}
                  className="p-2.5 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all"
                  title="Close Lightbox"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Lightbox Main Stage with Carousel Buttons */}
            <div className="flex-1 flex items-center justify-between relative max-h-[75vh]">
              
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                disabled={lightboxIndex === 0}
                className="absolute left-4 p-3 bg-white/5 hover:bg-white/15 disabled:opacity-10 text-white rounded-full z-10 transition-all"
                title="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Main Image Stage */}
              <div className="flex-1 flex items-center justify-center overflow-hidden h-full">
                <motion.img
                  key={lightboxIndex}
                  src={filteredImages[lightboxIndex].url}
                  alt={filteredImages[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  style={{ scale: zoomScale }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: zoomScale }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-full max-h-full object-contain rounded-lg transition-transform duration-100"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                disabled={lightboxIndex === filteredImages.length - 1}
                className="absolute right-4 p-3 bg-white/5 hover:bg-white/15 disabled:opacity-10 text-white rounded-full z-10 transition-all"
                title="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Footer Info */}
            <div className="text-center p-4 text-xs text-gray-400 max-w-xl mx-auto">
              <p className="leading-relaxed">
                {filteredImages[lightboxIndex].description}
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-teal-500/80">
                Image {lightboxIndex + 1} of {filteredImages.length} • Use buttons to zoom or swipe
              </p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
