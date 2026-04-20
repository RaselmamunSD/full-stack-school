"use client";

import { FC } from 'react';

const LoadingSkeleton: FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`animate-pulse ${className}`}>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-10 bg-gray-200 rounded-md w-full mb-4"></div>
      <div className="h-10 bg-gray-200 rounded-md w-full mb-4"></div>
      <div className="h-10 bg-gray-200 rounded-md w-1/2"></div>
    </div>
  );
};

export default LoadingSkeleton;

