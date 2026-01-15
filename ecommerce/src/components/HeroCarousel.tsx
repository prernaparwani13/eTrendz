import { useEffect, useState } from "react";

const images = [
  "https://cdn.prod.website-files.com/605826c62e8de87de744596e/676384c5f1eae7a1e79ae861_676380db23e86f70bf858c21_screenshot-2024-12-18-at-72506-pm-6762d4985739c.webp",
  "https://img.freepik.com/free-psd/black-friday-super-sale-web-banner-template_120329-6596.jpg?semt=ais_hybrid&w=740&q=80",
  "https://cdn.prod.website-files.com/605826c62e8de87de744596e/676384c5f1eae7a1e79ae897_67637ff16c3587260a520154_screenshot-2024-12-18-at-72404-pm-6762d48c6a7dd.webp",
  "https://img.freepik.com/free-vector/flat-horizontal-sale-banner-template-with-photo_23-2149000923.jpg"
];

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatically slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval); // Cleanup
  }, []);

  return (
    <div className="rounded-xl overflow-hidden shadow-md w-full">
      <img
        src={images[currentIndex]}
        alt={`Banner ${currentIndex}`}
        className="w-full h-[500px] object-cover transition-all duration-700"
      />
    </div>
  );
};

export default HeroCarousel;
