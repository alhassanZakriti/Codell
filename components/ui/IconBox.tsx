import React from 'react';
import { LucideIcon } from 'lucide-react';

interface IconBoxProps {
  icon: LucideIcon;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'accent';
  className?: string;
}

const IconBox: React.FC<IconBoxProps> = ({ 
  icon: Icon, 
  size = 'md', 
  color = 'accent',
  className = '' 
}) => {
  const sizeStyles = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };
  
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };
  
  const colorStyles = {
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
  };
  
  return (
    <div className={`${sizeStyles[size]} ${colorStyles[color]} rounded-xl flex items-center justify-center ${className}`}>
      <Icon className={iconSizes[size]} />
    </div>
  );
};

export default IconBox;
