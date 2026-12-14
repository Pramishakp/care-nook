import React, { useState } from 'react';

export const BrandMark: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => {
  const boxClass = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const svgClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <div
      className={`${boxClass} rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <svg className={svgClass} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M6 20V11C6 7.68629 8.68629 5 12 5C15.3137 5 18 7.68629 18 11V20H6Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M10.5 17C10.5 13.5 13 10.8 15.5 9.5C15.2 12.6 13.4 14.8 10.5 17Z" fill="#9FD3BE" />
        <circle cx="14.5" cy="16.2" r="1.15" fill="#9FD3BE" />
      </svg>
    </div>
  );
};

export const MaterialIcon: React.FC<{
  name: string;
  filled?: boolean;
  className?: string;
}> = ({ name, filled = false, className = '' }) => (
  <span
    className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`}
    aria-hidden="true"
  >
    {name}
  </span>
);

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}> = ({ src, alt, className = '', fallbackLabel }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-light-surface-variant via-light-surface-container to-light-secondary-container/40 dark:from-dark-surface-variant dark:via-dark-surface-container dark:to-dark-secondary-container/40 flex flex-col items-center justify-center gap-1 p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MaterialIcon name="spa" className="text-[28px] text-light-primary dark:text-dark-primary" />
        <span className="text-[12px] font-body text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const BottomSheetModal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, children }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[430px] max-h-[88vh] overflow-y-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-t sm:border border-light-outline-variant dark:border-dark-outline-variant rounded-t-[24px] sm:rounded-[20px] p-5 flex flex-col gap-4 rn-fade-up shadow-xl">
        <div className="w-10 h-1 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant mx-auto sm:hidden" />
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-headline text-[20px] leading-[26px] font-semibold text-light-primary dark:text-dark-primary">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container transition-colors"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
