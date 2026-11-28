import React from 'react';
import { EvidenceGrade } from '../types';

interface EvidenceBadgeProps {
  grade: EvidenceGrade;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({
  grade,
  size = 'md',
  showLabel = true
}) => {
  const gradeConfig: Record<
    EvidenceGrade,
    { label: string; short: string; text: string; desc: string }
  > = {
    A: {
      label: 'Grade A · Meta-Analysis',
      short: 'Grade A',
      text: 'text-[#0F6E4A]',
      desc: 'Systematic Reviews & Meta-Analyses of Multiple Randomized Human Trials'
    },
    B: {
      label: 'Grade B · Human RCTs',
      short: 'Grade B',
      text: 'text-[#0F6E4A]',
      desc: 'Double-Blind, Placebo-Controlled Human Clinical Trials'
    },
    C: {
      label: 'Grade C · Preliminary Data',
      short: 'Grade C',
      text: 'text-[#D97706]',
      desc: 'Observational Studies, Preliminary Human Data, or Mechanistic Research'
    },
    D: {
      label: 'Grade D · Insufficient Data',
      short: 'Grade D',
      text: 'text-[#64748B]',
      desc: 'Conflicting Results, Underpowered Studies, or Insufficient Peer-Reviewed Proof'
    }
  };

  const config = gradeConfig[grade];

  return (
    <span
      className={`inline-flex items-center font-semibold tracking-tight ${config.text} ${
        size === 'sm' ? 'text-xs' : 'text-xs'
      }`}
      title={config.desc}
    >
      {showLabel ? config.label : config.short}
    </span>
  );
};
