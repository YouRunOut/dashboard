import React from "react";

interface LegendLineProps {
  color: string;
  label: string;
  value?: string;
}

export const LegendLine: React.FC<LegendLineProps> = ({
  color,
  label,
  value,
}) => {
  return (
    <div
      className={`flex items-center justify-between h-[18px] gap-[10px] flex-shrink-0 ${
        value ? "w-full" : ""
      }`}
    >
      <div className="flex items-center gap-[4px] h-[14px] flex-shrink-0">
        <div
          className="w-[10px] h-[10px] rounded-full"
          style={{ backgroundColor: color }}
        />
        <span
          className="max-h-[14px] text-[14px] leading-[14px] font-medium tracking-[-0.03em] text-white/30 whitespace-nowrap overflow-hidden text-ellipsis"
          title={label}
        >
          {label}
        </span>
      </div>
      {value && (
        <span className="text-[16px] leading-[18px] font-normal tracking-[-0.03em] text-white opacity-90 whitespace-nowrap">
          {value}
        </span>
      )}
    </div>
  );
};
