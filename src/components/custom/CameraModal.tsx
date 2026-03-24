"use client";

import { useRef, useCallback, useState } from "react";
import Webcam from "react-webcam";
import { X, Camera, RefreshCw, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogHeader } from "@/components/ui/dialog";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (file: File) => void;
}

export const CameraModal = ({ isOpen, onClose, onCapture }: Props) => {
  const webcamRef = useRef<Webcam>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("environment");

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) setImgSrc(imageSrc);
  }, [webcamRef]);

  const toggleCamera = () => {
    setFacingMode(prev => prev === "user" ? "environment" : "user");
  };

  const handleConfirm = async () => {
    if (!imgSrc) return;
    
    // Convertir Base64 a File
    const res = await fetch(imgSrc);
    const blob = await res.blob();
    const file = new File([blob], `capture-${Date.now()}.jpg`, { type: "image/jpeg" });
    
    onCapture(file);
    setImgSrc(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden bg-black border-none rounded-3xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Cámara de Captura</DialogTitle>
        </DialogHeader>
        <div className="relative aspect-[3/4] flex items-center justify-center bg-slate-900">
          {imgSrc ? (
            <img src={imgSrc} className="w-full h-full object-cover" alt="Capture" />
          ) : (
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={{ facingMode }}
              className="w-full h-full object-cover"
            />
          )}

          {/* Controls Overlay */}
          <div className="absolute top-4 left-4 right-4 flex justify-between z-10">
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white bg-black/20 backdrop-blur-md rounded-full">
              <X className="w-5 h-5" />
            </Button>
            {!imgSrc && (
              <Button variant="ghost" size="icon" onClick={toggleCamera} className="text-white bg-black/20 backdrop-blur-md rounded-full">
                <RefreshCw className="w-5 h-5" />
              </Button>
            )}
          </div>

          <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-6 z-10">
            {imgSrc ? (
              <>
                <Button onClick={() => setImgSrc(null)} variant="outline" className="bg-white/10 text-white border-white/20 rounded-2xl h-14 px-8 backdrop-blur-lg">
                  REPETIR
                </Button>
                <Button onClick={handleConfirm} className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl h-14 px-8 shadow-xl shadow-blue-500/40 gap-2 font-bold">
                  <Check className="w-5 h-5" /> LISTO
                </Button>
              </>
            ) : (
              <button 
                onClick={capture}
                className="w-20 h-20 bg-white rounded-full border-8 border-white/20 flex items-center justify-center active:scale-90 transition-transform shadow-2xl"
              >
                <div className="w-14 h-14 bg-white border-2 border-black/10 rounded-full" />
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
