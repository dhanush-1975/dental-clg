import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ZoomIn, ZoomOut, RotateCw, Info } from "lucide-react";

const Dental3DModel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [info, setInfo] = useState<string>("");
  const { lang } = useLanguage();

  const toothInfo = {
    incisor: {
      en: "Incisor - Front teeth used for cutting food",
      kn: "ಇನ್ಸೈಸರ್ - ಆಹಾರವನ್ನು ಕತ್ತರಿಸಲು ಬಳಸುವ ಮುಂಬರಿ ಹಲ್ಲುಗಳು"
    },
    canine: {
      en: "Canine - Pointed teeth used for tearing",
      kn: "ಕ್ಯಾನೈನ್ - ಕಣಿವೆ ಮಾಡಲು ಬಳಸುವ ತೀಕ್ಷ್ಣ ಹಲ್ಲುಗಳು"
    },
    premolar: {
      en: "Premolar - Used for grinding and tearing",
      kn: "ಪ್ರಿಮೋಲಾರ್ - ರೀಸೆದುಕೊಳ್ಳಲು ಮತ್ತು ಕಣಿವೆ ಮಾಡಲು ಬಳಸಲಾಗುತ್ತದೆ"
    },
    molar: {
      en: "Molar - Large teeth used for grinding food",
      kn: "ಮೋಲಾರ್ - ಆಹಾರವನ್ನು ರೀಸೆದುಕೊಳ್ಳಲು ಬಳಸುವ ದೊಡ್ಡ ಹಲ್ಲುಗಳು"
    }
  };

  const toothConfigs = [
    { type: "incisor", x: "8%", y: "25%", label: "I1" },
    { type: "incisor", x: "14%", y: "25%", label: "I2" },
    { type: "canine", x: "20%", y: "25%", label: "C" },
    { type: "premolar", x: "26%", y: "25%", label: "P1" },
    { type: "premolar", x: "32%", y: "25%", label: "P2" },
    { type: "molar", x: "38%", y: "25%", label: "M1" },
    { type: "molar", x: "44%", y: "25%", label: "M2" },
    { type: "incisor", x: "56%", y: "25%", label: "I3" },
    { type: "incisor", x: "62%", y: "25%", label: "I4" },
    { type: "canine", x: "68%", y: "25%", label: "C2" },
    { type: "premolar", x: "74%", y: "25%", label: "P3" },
    { type: "premolar", x: "80%", y: "25%", label: "P4" },
    { type: "molar", x: "86%", y: "25%", label: "M3" },
    { type: "molar", x: "92%", y: "25%", label: "M4" },
    { type: "incisor", x: "8%", y: "65%", label: "L1" },
    { type: "incisor", x: "14%", y: "65%", label: "L2" },
    { type: "canine", x: "20%", y: "65%", label: "LC" },
    { type: "premolar", x: "26%", y: "65%", label: "LP1" },
    { type: "premolar", x: "32%", y: "65%", label: "LP2" },
    { type: "molar", x: "38%", y: "65%", label: "LM1" },
    { type: "molar", x: "44%", y: "65%", label: "LM2" },
    { type: "incisor", x: "56%", y: "65%", label: "L3" },
    { type: "incisor", x: "62%", y: "65%", label: "L4" },
    { type: "canine", x: "68%", y: "65%", label: "LC2" },
    { type: "premolar", x: "74%", y: "65%", label: "LP3" },
    { type: "premolar", x: "80%", y: "65%", label: "LP4" },
    { type: "molar", x: "86%", y: "65%", label: "LM3" },
    { type: "molar", x: "92%", y: "65%", label: "LM4" },
  ];

  const handleToothClick = (index: number, type: string) => {
    setSelectedTooth(index);
    setInfo(toothInfo[type as keyof typeof toothInfo][lang]);
  };

  const handleReset = () => {
    setSelectedTooth(null);
    setInfo("");
  };

  useEffect(() => {
    // Simulate 3D effect with SVG/Canvas for reliability
    if (!containerRef.current) return;
  }, [lang]);

  const handleZoomIn = () => {
    // Placeholder
  };

  const handleZoomOut = () => {
    // Placeholder
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-border shadow-lg bg-card">
      <div className="relative aspect-[16/9] bg-gradient-to-br from-blue-50 to-cyan-50">
        {/* Tooth Visualization */}
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid">
          {/* Upper Jaw Line */}
          <line x1="5" y1="30" x2="95" y2="30" stroke="#ccc" strokeWidth="0.5" />
          
          {/* Lower Jaw Line */}
          <line x1="5" y1="70" x2="95" y2="70" stroke="#ccc" strokeWidth="0.5" />

          {/* Render teeth */}
          {toothConfigs.map((tooth, index) => {
            const xPos = parseFloat(tooth.x);
            const yPos = parseFloat(tooth.y);
            const isSelected = selectedTooth === index;
            const baseColors: { [key: string]: string } = {
              incisor: "#e8f4f8",
              canine: "#d0e8f2",
              premolar: "#c8e1ed",
              molar: "#b8d4e8"
            };

            return (
              <g key={index} onClick={() => handleToothClick(index, tooth.type)}>
                {/* Tooth body */}
                <rect
                  x={xPos - 2}
                  y={yPos - 3}
                  width="4"
                  height="5"
                  fill={isSelected ? "#ff6b6b" : baseColors[tooth.type]}
                  stroke={isSelected ? "#ff6b6b" : "#999"}
                  strokeWidth="0.2"
                  rx="0.3"
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                />
                {/* Tooth label */}
                <text
                  x={xPos}
                  y={yPos + 0.5}
                  fontSize="1"
                  textAnchor="middle"
                  fill="#666"
                  fontWeight="bold"
                >
                  {index + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Controls */}
        <div className="absolute top-4 right-4 flex gap-2 z-20">
          <button
            onClick={handleZoomIn}
            className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={handleZoomOut}
            className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={handleReset}
            className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-100 transition-colors"
            title="Reset View"
          >
            <RotateCw className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Info Panel */}
        {info && (
          <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4 z-20 max-w-md">
            <div className="flex gap-2 items-start">
              <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">{lang === "en" ? "Selected Tooth" : "ಆಯ್ದ ಹಲ್ಲು"}</p>
                <p className="text-sm text-gray-600 mt-1">{info}</p>
              </div>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-md p-3 z-20">
          <p className="text-xs font-medium text-gray-700 mb-2">
            {lang === "en" ? "Tooth Types" : "ಹಲ್ಲಿನ ಪ್ರಕಾರಗಳು"}
          </p>
          <div className="space-y-1 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: "#e8f4f8" }} />
              <span>{lang === "en" ? "Incisor" : "ಇನ್ಸೈಸರ್"}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: "#d0e8f2" }} />
              <span>{lang === "en" ? "Canine" : "ಕ್ಯಾನೈನ್"}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: "#c8e1ed" }} />
              <span>{lang === "en" ? "Premolar" : "ಪ್ರಿಮೋಲಾರ್"}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: "#b8d4e8" }} />
              <span>{lang === "en" ? "Molar" : "ಮೋಲಾರ್"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dental3DModel;
