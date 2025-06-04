// components/PostSkeletonList.tsx
import React from 'react';
import PostSkeleton from './PostSkeleton';

interface PostSkeletonListProps {
  count?: number;
}

const PostSkeletonList: React.FC<PostSkeletonListProps> = ({ count = 3 }) => {
  return (
    <div className="mt-8 flex w-full flex-col items-center gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <PostSkeleton key={index} />
      ))}
    </div>
  );
};

export default PostSkeletonList;