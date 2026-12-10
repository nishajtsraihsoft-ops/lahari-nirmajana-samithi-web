import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ImageIcon } from 'lucide-react';
import { galleryImages } from '../data/gallery';
import SEO from '../components/SEO';

// Individual gallery image card with skeleton placeholder and smooth fade-in
const GalleryItem = ({ img, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Open image ${img.number}`}
      className="group relative rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-98 focus:outline-none focus:ring-2 focus:ring-themeBlue"
    >
      <div className="w-full aspect-[3/2] overflow-hidden bg-slate-100 relative">
        {/* Shimmer skeleton placeholder */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-pulse flex items-center justify-center">
            <ImageIcon className="w-6 h-6 text-slate-300 animate-pulse" />
          </div>
        )}
        <img
          src={img.image}
          alt=""
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-106 transition-all duration-500 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          loading="lazy"
        />
      </div>
    </div>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalLoaded, setModalLoaded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setModalLoaded(false);
    setIsZoomed(false);
  }, [selectedImage]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  // Prevent background scrolling when image zoom modal is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImage]);

  return (
    <div className="bg-[#ECEFF1]/70 py-5 sm:py-8 lg:py-10 px-2.5 sm:px-6 lg:px-8 min-h-screen selection:bg-themeBlue selection:text-white flex flex-col justify-start">
      <SEO
        title="ഫോട്ടോ ഗ്യാലറി | Photo Gallery"
        description="സംസ്ഥാന സമ്മേളനങ്ങൾ, പടയൊരുക്കം ക്യാമ്പുകൾ, റാലികൾ, ബോധവൽക്കരണ സദസ്സുകൾ എന്നിവയുടെ ചിത്രങ്ങൾ അടങ്ങിയ ഔദ്യോഗിക ഗ്യാലറി."
        canonicalPath="/gallery"
        type="website"
        schema={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          "name": "ലഹരി നിർമ്മാർജന സമിതി - ഫോട്ടോ ഗ്യാലറി",
          "description": "ലഹരി നിർമ്മാർജന സമിതിയുടെ പ്രധാന പരിപാടികളുടെ ഫോട്ടോകൾ.",
          "url": "https://www.laharinirmarjanasamithi.com/gallery"
        }}
      />

      {/* =========================================================================
          BOX-TYPE CONTAINER (Seamless Editorial Frame, Pure Images List)
         ========================================================================= */}
      <div className="max-w-7xl w-full mx-auto bg-white shadow-xl sm:shadow-2xl rounded-2xl sm:rounded-3xl border border-slate-200/80 overflow-hidden p-4 sm:p-7 lg:p-10">
        {/* Images Grid (4 in a row on Desktop, 3 on Tablet, 2 on Mobile) */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
          {galleryImages.map((img, idx) => (
            <GalleryItem
              key={img.id || idx}
              img={img}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Individual Responsive Image Zoom Modal (Rendered in Portal above Navbar & ScrollToTop) */}
      {selectedImage &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-white overflow-auto"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Zoomed image view"
          >
            {/* Image Container with Smooth Zoom-In & Top-Right Close Button */}
            <div
              className={`relative inline-flex items-center justify-center max-w-full max-h-full transition-transform duration-300 ease-out ${
                isZoomed ? 'scale-125 sm:scale-150' : 'scale-100'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {!modalLoaded && (
                <div className="w-10 h-10 border-3 border-slate-200 border-t-themeBlue rounded-full animate-spin" />
              )}

              {/* Close button at top-right corner of the image */}
              {modalLoaded && (
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close image"
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 z-20 p-2 rounded-full bg-black/65 hover:bg-black/90 text-white transition-colors shadow-lg cursor-pointer"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}

              <img
                src={selectedImage.image}
                alt=""
                onLoad={() => setModalLoaded(true)}
                onClick={() => setIsZoomed((prev) => !prev)}
                className={`block w-auto h-auto max-w-[92vw] sm:max-w-[88vw] max-h-[85vh] sm:max-h-[90vh] object-contain rounded-xl sm:rounded-2xl shadow-2xl transition-opacity duration-300 ${
                  modalLoaded ? 'opacity-100' : 'opacity-0'
                } ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Gallery;
