import { Star } from "lucide-react";
import { useState } from "react";

interface StarRatingProps {
  rating?: number;
  onRatingChange?: (rating: number) => void;
  size?: "sm" | "md" | "lg";
  readonly?: boolean;
}

export default function StarRating({ 
  rating = 0, 
  onRatingChange, 
  size = "md",
  readonly = false 
}: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);
  const [currentRating, setCurrentRating] = useState(rating);

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8"
  };

  const handleClick = (value: number) => {
    if (readonly) return;
    setCurrentRating(value);
    onRatingChange?.(value);
  };

  const displayRating = hoverRating || currentRating;

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => handleClick(value)}
          onMouseEnter={() => !readonly && setHoverRating(value)}
          onMouseLeave={() => !readonly && setHoverRating(0)}
          disabled={readonly}
          className={`transition-transform ${!readonly && 'hover:scale-110'}`}
          data-testid={`star-${value}`}
        >
          <Star
            className={`${sizeClasses[size]} ${
              value <= displayRating
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-none text-muted-foreground'
            }`}
          />
        </button>
      ))}
    </div>
  );
}
