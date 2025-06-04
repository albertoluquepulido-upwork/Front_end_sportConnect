// components/PostSkeleton.tsx
import React from 'react';

const PostSkeleton: React.FC = () => {
  return (
    <div className="w-full border border-gray-400 bg-white p-4 shadow-sm animate-pulse">
      {/* Header skeleton */}
      <div className="mb-2 flex items-center gap-4">
        <div className="h-10 w-10 bg-gray-300 rounded-full"></div>
        <div>
          <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
          <div className="h-3 bg-gray-300 rounded w-32"></div>
        </div>
      </div>

      {/* Body skeleton */}
      <div className="mb-4">
        <div className="h-5 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-full mb-1"></div>
        <div className="h-4 bg-gray-300 rounded w-5/6 mb-2"></div>
        
        {/* Image skeleton (opcional) */}
        <div className="h-48 bg-gray-300 rounded-md mt-2"></div>
      </div>

      {/* Footer skeleton */}
      <div className="flex items-center justify-around border-t pt-2">
        <div className="h-5 w-5 bg-gray-300 rounded"></div>
        <div className="h-5 w-5 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default PostSkeleton;