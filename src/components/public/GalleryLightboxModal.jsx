import React from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
const GalleryLightboxModal = ({ photo, photos, onClose, onNavigate }) => {
  if (!photo) return null;
  const currentIndex = photos.findIndex((p) => p.id === photo.id);
  const handlePrev = (e) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
    onNavigate(photos[prevIndex]);
  };
  const handleNext = (e) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % photos.length;
    onNavigate(photos[nextIndex]);
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 animate-fadeIn"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white hover:text-rose-400 text-2xl p-2 z-50 transition-colors"
        title="Close Preview"
      >
        <FaTimes />
      </button>
      <button
        onClick={handlePrev}
        className="absolute left-6 text-white hover:text-teal-400 bg-white/10 hover:bg-white/20 p-3.5 rounded-full z-50 transition-all"
        title="Previous Photo"
      >
        <FaChevronLeft className="text-xl" />
      </button>
      <div
        className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.title}
          className="max-h-[70vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/10"
        />
        <div className="mt-4 text-center text-white space-y-1">
          <h3 className="text-lg font-bold">{photo.title}</h3>
          <p className="text-xs text-slate-300 max-w-lg">{photo.category} • {photo.description}</p>
          <span className="inline-block text-[10px] bg-teal-600/80 text-white font-mono px-3 py-1 rounded-full mt-2">
            Image {currentIndex + 1} of {photos.length}
          </span>
        </div>
      </div>
      <button
        onClick={handleNext}
        className="absolute right-6 text-white hover:text-teal-400 bg-white/10 hover:bg-white/20 p-3.5 rounded-full z-50 transition-all"
        title="Next Photo"
      >
        <FaChevronRight className="text-xl" />
      </button>
    </div>
  );
};
export default GalleryLightboxModal;