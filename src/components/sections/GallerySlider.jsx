import { useState, useEffect } from 'react';

function GallerySlider({ images, autoPlay = true, interval = 3000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, images.length]);

  const goToSlide = (index) => setCurrentIndex(index);
  const goToPrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  const goToNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl">
      {images.map((img, index) => (
        <div
          key={index}
          className="absolute inset-0 bg-cover bg-fixed bg-center transition-opacity duration-700"
          style={{
            backgroundImage: `url('${img}')`,
            opacity: index === currentIndex ? 1 : 0,
          }}
        />
      ))}

      {/* <button
        onClick={goToPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary w-9 h-9 rounded-full flex items-center justify-center transition-all z-10"
      >
        <span className="material-symbols-outlined text-lg">chevron_left</span>
      </button> */}
      {/* <button
        onClick={goToNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary w-9 h-9 rounded-full flex items-center justify-center transition-all z-10"
      >
        <span className="material-symbols-outlined text-lg">chevron_right</span>
      </button> */}

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              goToSlide(index);
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-6' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default GallerySlider;