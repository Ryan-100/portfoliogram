import React, { useState, useEffect, useCallback } from 'react';
import { Highlight } from '../../types';

interface HighlightModalProps {
  highlight: Highlight | null;
  onClose: () => void;
}

const STORY_DURATION = 5000; // 5 seconds

export const HighlightModal: React.FC<HighlightModalProps> = ({ highlight, onClose }) => {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const goToNext = useCallback(() => {
    if (highlight && highlight.items && currentItemIndex < highlight.items.length - 1) {
      setCurrentItemIndex(prev => prev + 1);
    } else {
      onClose();
    }
  }, [currentItemIndex, highlight, onClose]);

  useEffect(() => {
    if (highlight && highlight.items && highlight.items.length > 0) {
      setCurrentItemIndex(0);
      setProgress(0);
    }
  }, [highlight]);

  useEffect(() => {
    if (!highlight || !highlight.items || highlight.items.length === 0) return;

    setProgress(0); // Reset progress for new item

    const timer = setTimeout(goToNext, STORY_DURATION);
    
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + (100 / (STORY_DURATION / 100));
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [currentItemIndex, highlight, goToNext]);

  // Guard against rendering if there's no highlight or it has no items.
  if (!highlight || !highlight.items || highlight.items.length === 0) {
    return null;
  }

  const currentItem = highlight.items[currentItemIndex];

  const goToPrevious = () => {
    if (currentItemIndex > 0) {
      setCurrentItemIndex(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="relative w-full max-w-sm h-[90vh] bg-dark-bg-secondary rounded-lg overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="absolute top-2 left-2 right-2 flex gap-1 z-10">
          {highlight.items.map((_, index) => (
            <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 linear"
                style={{ width: `${index === currentItemIndex ? progress : (index < currentItemIndex ? 100 : 0)}%` }}
              />
            </div>
          ))}
        </div>
        
        <div className="absolute top-5 left-4 flex items-center gap-2 z-10">
          <img src={highlight.coverUrl} alt={highlight.title} className="w-8 h-8 rounded-full" />
          <span className="text-white text-sm font-semibold">{highlight.title}</span>
        </div>

        <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors text-3xl z-10 leading-none">&times;</button>
        
        {/* Guard for currentItem to prevent crash */}
        {currentItem && <img src={currentItem.imageUrl} alt={currentItem.title} className="w-full h-full object-cover" />}
        
        <div className="absolute inset-0 flex">
            <button aria-label="Previous story" className="w-1/2 h-full" onClick={goToPrevious}></button>
            <button aria-label="Next story" className="w-1/2 h-full" onClick={goToNext}></button>
        </div>

        {/* Guard for currentItem to prevent crash */}
        {currentItem && (
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white text-center">
            <h3 className="font-bold text-lg">{currentItem.title}</h3>
            <p className="text-sm">{currentItem.subtitle}</p>
            <p className="text-xs mt-1 opacity-90">{currentItem.description}</p>
            </div>
        )}
      </div>
    </div>
  );
};
