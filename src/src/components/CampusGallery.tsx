import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronLeft, ChevronRight, Building2, MapPin, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const CampusGallery = () => {
  const { lang } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const campusImages = [
    {
      id: 1,
      title: lang === 'kn' ? "ಪ್ರಧಾನ ಕ್ಯಾಂಪಸ್ ಕಟ್ಟಡ" : "Main Campus Building",
      description: lang === 'kn' ? "ರಾಜರಾಜೇಶ್ವರಿ ದಂತ ಕಾಲೇಜು ಮುಖ್ಯ ಚಿಕಿತ್ಸಾ ಸೌಲಭ್ಯ" : "Rajarajeshwari Dental College main medical facility with modern architecture",
      url: "/campus-1.jpg",
      location: "Bangalore, India"
    },
    {
      id: 2,
      title: lang === 'kn' ? "ಶಿಕ್ಷಣ ನೆರೆ" : "Academic Block",
      description: lang === 'kn' ? "ಅತ್ಯಾಧುನಿಕ ಕ್ಲಾಸರೂಮ್ ಮತ್ತು ಸಂಶೋಧನಾ ಸೌಲಭ್ಯ" : "State-of-the-art classrooms and research facility",
      url: "/campus-2.jpg",
      location: "Bangalore, India"
    },
    {
      id: 3,
      title: lang === 'kn' ? "ಕಲಿಕಾ ನೆರೆ" : "Learning Center",
      description: lang === 'kn' ? "ತಾಜಾ ಪ್ರಯೋಗಶಾಲೆ ಮತ್ತು ಶಿಕ್ಷಾ ಸಾಮಗ್ರಿ" : "Modern labs and educational resources",
      url: "/campus-3.jpg",
      location: "Bangalore, India"
    },
    {
      id: 4,
      title: lang === 'kn' ? "ಮುಖ್ಯಾಲಯ" : "Administration Block",
      description: lang === 'kn' ? "ಪ್ರಶಾಸನ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿ ಸೇವೆ ಕೇಂದ್ರ" : "Administration and student services center",
      url: "/campus-4.jpg",
      location: "Bangalore, India"
    },
    {
      id: 5,
      title: lang === 'kn' ? "ಪ್ರವೇಶ ನೆರೆ" : "Entrance Hall",
      description: lang === 'kn' ? "ಸುಂದರ ಪ್ರವೇಶ ದ್ವಾರ ಮತ್ತು ಸ್ವಾಗತ ಕೇಂದ್ರ" : "Beautiful entrance and welcome center",
      url: "/campus-5.jpg",
      location: "Bangalore, India"
    },
    {
      id: 6,
      title: lang === 'kn' ? "ಚಿಕಿತ್ಸಕ ನೆರೆ" : "Treatment Wing",
      description: lang === 'kn' ? "ಆಧುನಿಕ ದಂತ ಚಿಕಿತ್ಸೆ ಕೇಂದ್ರ" : "Modern dental treatment center",
      url: "/campus-6.jpg",
      location: "Bangalore, India"
    }
  ];

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % campusImages.length);
    setImageError(false);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + campusImages.length) % campusImages.length);
    setImageError(false);
  };

  const currentImage = campusImages[currentImageIndex];

  return (
    <div className="w-full space-y-6">
      {/* Main Image Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl overflow-hidden border border-border shadow-lg"
      >
        <div className="relative bg-muted aspect-video w-full overflow-hidden">
          {!imageError ? (
            <img
              src={currentImage.url}
              alt={currentImage.title}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-yellow-50 to-amber-50">
              <AlertCircle className="w-16 h-16 text-warning/40 mb-2" />
              <p className="text-warning font-medium">{lang === 'kn' ? "ಚಿತ್ರ ಲೋಡ್ ಆಗಿಲ್ಲ" : "Image Not Found"}</p>
              <p className="text-warning text-xs mt-1">
                {lang === 'kn' 
                  ? "ಈ ಚಿತ್ರವನ್ನು /public ಫೋಲ್ಡರ್‌ಗೆ ಸೇರಿಸಿ"
                  : "Add image to /public folder"}
              </p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
          <button
            onClick={handlePrevImage}
            className="bg-primary/80 hover:bg-primary text-primary-foreground p-2 rounded-full transition-all shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="bg-primary/80 text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
            {currentImageIndex + 1} / {campusImages.length}
          </span>
          <button
            onClick={handleNextImage}
            className="bg-primary/80 hover:bg-primary text-primary-foreground p-2 rounded-full transition-all shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {/* Image Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={currentImageIndex}
        className="space-y-3 bg-card rounded-lg border border-border p-4"
      >
        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          {currentImage.title}
        </h3>
        <p className="text-muted-foreground text-sm">{currentImage.description}</p>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {currentImage.location}
        </p>
      </motion.div>

      {/* Image Thumbnails */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {campusImages.map((img, idx) => (
          <button
            key={img.id}
            onClick={() => {
              setCurrentImageIndex(idx);
              setImageError(false);
            }}
            className={`shrink-0 h-20 w-32 rounded-lg overflow-hidden border-2 transition-all ${
              idx === currentImageIndex
                ? "border-primary shadow-lg"
                : "border-border hover:border-primary/50"
            }`}
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Campus Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
          <h4 className="font-semibold text-foreground mb-3">
            {lang === 'kn' ? "🏢 ಸೌಲಭ್ಯಗಳು" : "🏢 Facilities"}
          </h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>✓ {lang === 'kn' ? "ಆಧುನಿಕ ಶ್ರೇಣಿಗಳು" : "Modern Classrooms"}</li>
            <li>✓ {lang === 'kn' ? "ಸಂಶೋಧನಾ ಪ್ರಯೋಗಶಾಲೆಗಳು" : "Research Labs"}</li>
            <li>✓ {lang === 'kn' ? "ದಂತ ನೋವುಹೋಗುವ ಸ್ಥಾನ" : "Dental Chairs"}</li>
            <li>✓ {lang === 'kn' ? "ಗ್ರಂಥಾಲಯ" : "Library"}</li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg p-4 border border-accent/20">
          <h4 className="font-semibold text-foreground mb-3">
            {lang === 'kn' ? "🏗️ ಮೂಲಸಂರಚನೆ" : "🏗️ Infrastructure"}
          </h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>✓ {lang === 'kn' ? "ಮುಖ್ಯ ಕ್ಯಾಂಪಸ್" : "Main Campus"}</li>
            <li>✓ {lang === 'kn' ? "ಕ್ರೀಡಾ ಮೈದಾನ" : "Sports Ground"}</li>
            <li>✓ {lang === 'kn' ? "ಆಹಾರ ಭವನ" : "Cafeteria"}</li>
            <li>✓ {lang === 'kn' ? "ಆಡಿಟೋರಿಯಮ್" : "Auditorium"}</li>
          </ul>
        </div>
      </div>

      {/* Setup Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-info/10 border border-info/30 rounded-lg p-4"
      >
        <h4 className="font-semibold text-info mb-3">
          {lang === 'kn' ? "📸 ಚಿತ್ರಗಳನ್ನು ಸೇಟಅಪ್ ಮಾಡಿ" : "📸 Setup College Images"}
        </h4>
        <ol className="text-xs text-muted-foreground space-y-2 list-decimal list-inside">
          <li>
            {lang === 'kn' 
              ? "ನಿಮ್ಮ ಕಾಲೇಜಿನ ಫೋಟೋಗಳನ್ನು JPG ಅಥವಾ PNG ರೂಪದಲ್ಲಿ ತಯಾರಿಸಿ"
              : "Prepare college photos in JPG/PNG format"}
          </li>
          <li>
            {lang === 'kn'
              ? "ಈ ಫೋಲ್ಡರ್ /public ಗೆ ನಕಲಿ ಮಾಡಿ: campus-1.jpg, campus-2.jpg ಮತ್ತು ಹೆಚ್ಚಿನ ಚಿತ್ರಗಳು"
              : "Copy images to /public folder: campus-1.jpg, campus-2.jpg, etc."}
          </li>
          <li>
            {lang === 'kn'
              ? "ನಿಮ್ಮ ಬ್ರೌಝರ್‌ನಲ್ಲಿ ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ (F5)"
              : "Refresh page (F5) in browser to see images"}
          </li>
        </ol>
        <div className="mt-3 p-3 bg-info/20 rounded text-xs text-info font-medium">
          {lang === 'kn'
            ? "💡 ಸೂಚನೆ: ಚಿತ್ರಗಳು /public/campus-1.jpg, /public/campus-2.jpg ಸ್ಥಳಕ್ಕೆ ನಿರೀಕ್ಷೆ"
            : "💡 Note: Images expected at /public/campus-1.jpg, campus-2.jpg, etc."}
        </div>
      </motion.div>
    </div>
  );
};

export default CampusGallery;
