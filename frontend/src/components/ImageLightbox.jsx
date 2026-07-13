import { useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import "../css/ImageLightbox.css";

/**
 * Fullscreen photo viewer. Renders on top of the page when `images` has
 * at least one item — the parent controls open/closed state and which
 * index is active, this component only handles the overlay UI and
 * keyboard/click navigation.
 */
function ImageLightbox({ images, activeIndex, onClose, onNavigate }) {
  const goPrev = useCallback(() => {
    onNavigate((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onNavigate]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    // Prevent the page behind the overlay from scrolling while it's open.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [goPrev, goNext, onClose]);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        <X size={26} strokeWidth={2} />
      </button>

      {images.length > 1 && (
        <button
          className="lightbox-nav lightbox-prev"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous image"
        >
          <ChevronLeft size={30} strokeWidth={2} />
        </button>
      )}

      <img
        src={images[activeIndex]}
        alt={`Photo ${activeIndex + 1}`}
        className="lightbox-image"
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && (
        <button
          className="lightbox-nav lightbox-next"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next image"
        >
          <ChevronRight size={30} strokeWidth={2} />
        </button>
      )}

      {images.length > 1 && (
        <div className="lightbox-counter">
          {activeIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
}

export default ImageLightbox;