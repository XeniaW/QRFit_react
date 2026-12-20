import React from 'react';
import { useAppearance } from '../../contexts/AppearanceContext';
import './BrandMark.css';

const BrandMark: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { mascotEnabled } = useAppearance();
  return mascotEnabled
    ? <img className={`brand-mark brand-mark--mascot ${className}`} src="/assets/pl_icon/icon_nf_matt.png" alt="PawerLifting" />
    : <span className={`brand-mark brand-mark--neutral ${className}`} aria-label="PawerLifting">PL</span>;
};

export default BrandMark;
