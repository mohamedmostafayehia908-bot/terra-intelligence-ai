import React from 'react';
import { ShieldCheck, Info, AlertTriangle, Cpu } from 'lucide-react';

interface DataQualityBadgeProps {
  status?: string;
  source?: string;
}

export const DataQualityBadge: React.FC<DataQualityBadgeProps> = ({
  status = 'Observed Data',
  source,
}) => {
  const isObserved = status.toLowerCase().includes('observed');
  const isModel = status.toLowerCase().includes('model') || status.toLowerCase().includes('estimate');
  const isSimulated = status.toLowerCase().includes('simulat');

  let badgeColor = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800';
  let Icon = ShieldCheck;

  if (isModel) {
    badgeColor = 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border-blue-300 dark:border-blue-800';
    Icon = Cpu;
  } else if (isSimulated) {
    badgeColor = 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-300 dark:border-purple-800';
    Icon = Info;
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${badgeColor}`}>
      <Icon className="w-3.5 h-3.5" />
      <span>{status}</span>
      {source && <span className="opacity-75 font-normal">| {source}</span>}
    </div>
  );
};
