
import React from 'react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

const StarIcon: React.FC<{ filled: boolean; halfFilled: boolean }> = ({ filled, halfFilled }) => (
    <svg className={`w-4 h-4 ${filled || halfFilled ? 'text-secondary' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.164c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.446a1 1 0 00-1.175 0l-3.368 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.06 9.384c-.783-.57-.38-1.81.588-1.81h4.164a1 1 0 00.95-.69L9.049 2.927z"/>
    </svg>
);


const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5 }) => {
  const stars = [];
  for (let i = 1; i <= maxRating; i++) {
    const filled = i <= rating;
    const halfFilled = !filled && i - 0.5 <= rating;
    stars.push(<StarIcon key={i} filled={filled} halfFilled={halfFilled} />);
  }

  return <div className="flex items-center">{stars}</div>;
};

export default StarRating;
