import praxiLogo from '../images/praxiLogo.webp'
import React from 'react';

interface PraxiLogoProps {
  className?: string;
  onClick?: () => void
  alt: string
}

const PraxiLogo: React.FC<PraxiLogoProps> = ({ className = '', onClick, alt}) => {
    return (
    <img src={praxiLogo} alt={alt} onClick={onClick} className={`h-12 sm:h-14 lg:h-16 cursor-pointer ${className}`}/>
    );
};

export default PraxiLogo

