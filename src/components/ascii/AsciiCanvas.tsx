import React, { useEffect, useRef, useState } from 'react';
import type { AsciiVignetteBloomConfig } from '../../types/asciiEngine';
import { AsciiVignetteBloomRenderer } from '../../lib/asciiVignetteBloomEngine';

interface AsciiCanvasProps {
  imageSrc: string;
  config: AsciiVignetteBloomConfig;
  className?: string;
  onFpsUpdate?: (fps: number) => void;
}

export const AsciiCanvas: React.FC<AsciiCanvasProps> = ({
  imageSrc,
  config,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<AsciiVignetteBloomRenderer | null>(null);
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load Image
  useEffect(() => {
    setIsLoading(true);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setImageElement(img);
      setIsLoading(false);
    };
    img.onerror = () => {
      // Fallback
      setIsLoading(false);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  // Initialize Renderer & Resize Observer
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const renderer = new AsciiVignetteBloomRenderer(canvasRef.current);
    rendererRef.current = renderer;

    const updateSize = () => {
      if (!containerRef.current || !canvasRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const width = Math.floor(rect.width);
      const height = Math.floor(rect.height);
      if (width > 0 && height > 0) {
        renderer.setSize(width, height);
      }
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      renderer.stopAnimation();
    };
  }, []);

  // Animation Loop driven by config
  useEffect(() => {
    if (!rendererRef.current || !imageElement) return;

    rendererRef.current.startAnimation(
      () => imageElement,
      () => config
    );

    return () => {
      rendererRef.current?.stopAnimation();
    };
  }, [imageElement, config]);

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden bg-black ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-charcoal/80 text-gold font-mono text-xs tracking-widest uppercase">
          <span className="animate-pulse">RASTERIZING ASCII BUFFER...</span>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-crosshair select-none"
      />
    </div>
  );
};
