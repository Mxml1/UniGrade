import { useId } from 'react';

interface UniGradeLogoProps {
  size?: number;
  className?: string;
  monochrome?: boolean;
}

/**
 * Geometric "Metric" U-monogram for UniGrade.
 * Stepped left modules represent course/credit inputs uniting into a continuous GPA trajectory.
 */
export const UniGradeLogo = ({
  size = 28,
  className = '',
  monochrome = false,
}: UniGradeLogoProps) => {
  const safeId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const primaryId = `unigrade-primary-${safeId}`;
  const accentId = `unigrade-accent-${safeId}`;

  const primaryFill = monochrome ? 'currentColor' : `url(#${primaryId})`;
  const accentFill = monochrome ? 'currentColor' : `url(#${accentId})`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {!monochrome && (
        <defs>
          <linearGradient id={primaryId} x1="8" y1="56" x2="56" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7167F0" />
            <stop offset="100%" stopColor="#8B83FF" />
          </linearGradient>
          <linearGradient id={accentId} x1="12" y1="48" x2="54" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7D74F7" />
            <stop offset="100%" stopColor="#A19BFF" />
          </linearGradient>
        </defs>
      )}
      <rect x="11" y="9" width="10" height="8" fill={accentFill} />
      <rect x="11" y="22" width="10" height="8" fill={accentFill} />
      <path
        d="M11 35A21 21 0 0 0 53 35V9H43V35A11 11 0 0 1 21 35H11Z"
        fill={primaryFill}
      />
    </svg>
  );
};
