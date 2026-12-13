import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SpecialtyDish } from '../data/specialties';
import { DishImage } from './DishImage';

interface DishModalProps {
  dish: SpecialtyDish | null;
  onClose: () => void;
}

export function DishModal({ dish, onClose }: DishModalProps) {
  useEffect(() => {
    if (!dish) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FBF9F5] border border-stone-200 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <div className="flex items-center gap-2 text-xs text-stone-600 font-medium">
            <span>{dish.regionLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết món ăn"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-stone-100">
            <DishImage
              src={dish.imageUrl}
              alt={dish.name}
              title={dish.name}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-xs font-serif italic text-stone-500">{dish.imageCaption}</p>

          <div className="space-y-4">
            <h3
              id="dish-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 [text-wrap:balance]"
            >
              {dish.name}
            </h3>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-stone-200 text-sm">
              <div>
                <dt className="text-xs text-stone-500 mb-1">Xuất xứ nổi bật</dt>
                <dd className="font-medium text-stone-900">{dish.origin}</dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500 mb-1">Cách thưởng thức ngon nhất</dt>
                <dd className="text-stone-700 leading-relaxed">{dish.enjoymentTip}</dd>
              </div>
            </dl>

            <p className="text-stone-700 leading-relaxed text-base">{dish.fullDesc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
