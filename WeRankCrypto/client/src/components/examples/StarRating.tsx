import StarRating from '../StarRating';
import { useState } from 'react';

export default function StarRatingExample() {
  const [rating, setRating] = useState(4);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Interactive Rating</p>
        <StarRating 
          rating={rating} 
          onRatingChange={(r) => {
            setRating(r);
            console.log('Rating changed to:', r);
          }} 
          size="lg"
        />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Read-only Rating</p>
        <StarRating rating={3.5} readonly size="md" />
      </div>
    </div>
  );
}
