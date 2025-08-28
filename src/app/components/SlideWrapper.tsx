import React from 'react';

interface SlideWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const SlideWrapper: React.FC<SlideWrapperProps> = ({ children, className = "" }) => {
  return (
    <section className={`min-h-screen flex items-center justify-center relative ${className}`}>
      {children}
    </section>
  );
};

export default SlideWrapper;