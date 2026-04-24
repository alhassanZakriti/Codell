import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'white' | 'grey' | 'primary';
  id?: string;
}

const Section: React.FC<SectionProps> = ({ 
  children, 
  className = '', 
  background = 'white',
  id 
}) => {
  const bgStyles = {
    white: 'bg-white',
    grey: 'bg-background-light',
    primary: 'bg-primary text-white',
  };
  
  return (
    <section id={id} className={`py-20 ${bgStyles[background]} ${className}`}>
      <div className="container mx-auto px-6 sm:px-4 max-w-7xl">
        {children}
      </div>
    </section>
  );
};

export default Section;
