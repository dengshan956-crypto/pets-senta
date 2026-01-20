"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Upload,
  Download,
  RefreshCw,
  AlertCircle,
  Image as ImageIcon,
  ChevronRight,
} from "lucide-react";
import { XMAS_STYLES } from "./xmas/constants";
import { transformImage } from "./xmas/services/geminiService";
import { XmasStyle } from "./xmas/types";

const Snowflake = () => {
  const [style, setStyle] = useState<Record<string, string | number>>({});

  useEffect(() => {
    setStyle({
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 10 + 5}s`,
      animationDelay: `${Math.random() * 5}s`,
      opacity: Math.random(),
      fontSize: `${Math.random() * 10 + 10}px`,
    });
  }, []);

  return <div className="snowflake" style={style}>❄</div>;
};

export default function Home() {
  const [selectedStyle, setSelectedStyle] = useState<XmasStyle>(XMAS_STYLES[0]);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target?.result as string);
        setTransformedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTransform = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setError(null);
    try {
      const result = await transformImage(originalImage, selectedStyle.prompt);
      setTransformedImage(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong while sprinkling magic dust.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = () => {
    if (!transformedImage) return;
    const link = document.createElement("a");
    link.href = transformedImage;
    link.download = `xmas-magic-${selectedStyle.id}.png`;
    link.click();
  };

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center">
      {[...Array(30)].map((_, i) => (
        <Snowflake key={i} />
      ))}

      <header className="text-center mb-12 animate-fade-in">
        <div className="inline-block p-2 px-6 rounded-full bg-red-900/40 border border-red-500/30 text-red-200 mb-4 text-sm font-medium">
          Merry Christmas! 🎄
        </div>
        <h1 className="text-6xl md:text-8xl font-xmas text-red-500 drop-shadow-lg mb-4">
          Xmas Magic
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
          Turn your memories into festive masterpieces with AI magic. Choose a style and upload a photo!
        </p>
      </header>

      <main className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
        <div className="lg:col-span-4 space-y-4 lg:space-y-8">
          <section className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-4 lg:p-6 rounded-3xl shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles className="text-yellow-400 w-5 h-5" />
              Pick a Festive Style
            </h3>
            <div className="space-y-3">
              {XMAS_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center gap-4 border ${
                    selectedStyle.id === style.id
                      ? "bg-red-600/20 border-red-500 ring-1 ring-red-500"
                      : "bg-slate-800/40 border-slate-700 hover:border-slate-500 hover:bg-slate-800/60"
                  }`}
                >
                  <span className="text-3xl">{style.icon}</span>
                  <div>
                    <h4 className="font-semibold text-white">{style.name}</h4>
                    <p className="text-xs text-slate-400 leading-tight">{style.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <button
            onClick={handleTransform}
            disabled={!originalImage || isProcessing}
            className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg transition-all duration-500 shadow-xl shadow-red-900/20 ${
              !originalImage || isProcessing
                ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                : "bg-gradient-to-r from-red-600 to-red-800 text-white hover:scale-105 hover:from-red-500 active:scale-95"
            }`}
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-6 h-6 animate-spin" />
                Working magic...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Sprinkle Xmas Magic!
              </>
            )}
          </button>
        </div>

        <div className="lg:col-span-8 space-y-4 lg:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 h-full">
            <div className="relative group rounded-3xl overflow-hidden bg-slate-900/60 border border-dashed border-slate-700 h-[300px] lg:h-[400px] flex items-center justify-center transition-all">
              {originalImage ? (
                <>
                  <img
                    src={originalImage}
                    alt="Original"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs text-white">
                    Original Photo
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-4 right-4 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/20"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <div
                  className="flex flex-col items-center gap-4 cursor-pointer p-10 text-center"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-red-900/30 group-hover:text-red-400 transition-all">
                    <Upload className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-white mb-2">Upload your photo</p>
                    <p className="text-sm text-slate-500">Drag and drop or click to browse</p>
                  </div>
                </div>
              )}
              <input
                type="file"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
              />
            </div>

            <div className="relative rounded-3xl overflow-hidden bg-slate-900/60 border border-slate-800 h-[300px] lg:h-[400px] flex items-center justify-center transition-all group shadow-2xl">
              {transformedImage ? (
                <>
                  <img
                    src={transformedImage}
                    alt="Transformed"
                    className="w-full h-full object-cover animate-in fade-in zoom-in duration-700"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-red-600/80 backdrop-blur-md rounded-full text-xs text-white font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Xmas Version
                  </div>
                  <button
                    onClick={downloadImage}
                    className="absolute bottom-4 right-4 flex items-center gap-2 p-3 px-5 bg-green-600 hover:bg-green-500 text-white rounded-full transition-all shadow-xl font-bold"
                  >
                    <Download className="w-5 h-5" />
                    Save
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center gap-4 text-center p-10 text-slate-600">
                  <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center opacity-30">
                    <ImageIcon className="w-10 h-10" />
                  </div>
                  <p className="text-lg">Magic result will appear here</p>
                  {isProcessing && (
                    <div className="flex items-center gap-2 text-red-400 font-medium">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Mixing hot cocoa & magic...
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-2xl flex items-start gap-3 animate-shake">
              <AlertCircle className="text-red-500 w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-red-500">Grinch Alert!</h4>
                <p className="text-red-200/80 text-sm">{error}</p>
              </div>
            </div>
          )}

          <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800/50">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-red-500" />
              Pro Tips for Best Results
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                Clear indoor or outdoor photos work best.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                Images with good lighting enhance the magic.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                Try different styles for unique vibes!
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                People in photos will get festive upgrades!
              </li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="mt-20 text-slate-500 text-center text-sm">
        <p>© 2024 Xmas Magic AI. Made with 🎁 and ✨</p>
      </footer>
    </div>
  );
}
