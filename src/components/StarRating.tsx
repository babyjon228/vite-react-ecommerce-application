import { Star, StarHalf } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: number;
  showText?: boolean;
}

export default function StarRating({ rating, count, size = 16, showText = false }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.3;

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={`full-${i}`} size={size} className="fill-amber-400 text-amber-400" />
        ))}
        {hasHalf && <StarHalf size={size} className="fill-amber-400 text-amber-400" />}
        {Array.from({ length: 5 - fullStars - (hasHalf ? 1 : 0) }).map((_, i) => (
          <Star key={`empty-${i}`} size={size} className="text-slate-300 dark:text-slate-600" />
        ))}
      </div>
      {showText && count !== undefined && (
        <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">({count} reviews)</span>
      )}
    </div>
  );
}
