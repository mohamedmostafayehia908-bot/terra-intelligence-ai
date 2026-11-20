import React from 'react';

interface GaugeChartProps {
  value: number; // 0 to 100
  title: string;
  size?: number;
  subtitle?: string;
}

export const GaugeChart: React.FC<GaugeChartProps> = ({
  value,
  title,
  size = 180,
  subtitle,
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const strokeWidth = 14;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = Math.PI * radius; // Half circle
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  let color = '#10b981'; // Green
  if (clamped < 40) color = '#ef4444'; // Red
  else if (clamped < 70) color = '#f59e0b'; // Amber

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative" style={{ width: size, height: size / 1.7 }}>
        <svg width={size} height={size} className="overflow-visible">
          {/* Background Arc */}
          <path
            d={`M ${strokeWidth} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth} ${size / 2}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-200 dark:text-slate-800"
            strokeLinecap="round"
          />
          {/* Progress Arc */}
          <path
            d={`M ${strokeWidth} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth} ${size / 2}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
          <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {Math.round(clamped)}
          </span>
          <span className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
            / 100
          </span>
        </div>
      </div>
      <span className="mt-3 font-semibold text-sm text-slate-800 dark:text-slate-200 text-center">
        {title}
      </span>
      {subtitle && (
        <span className="text-xs text-slate-500 dark:text-slate-400 text-center mt-0.5">
          {subtitle}
        </span>
      )}
    </div>
  );
};
