import React from 'react';
import { IndicatorList } from "./statistic-ul-tag";

interface DailyMetricsBlockProps {
  date: string;
  data: Array<{
    color: string;
    name: string;
    text1: string;
    text2?: string;
    value1?: {
      isPositive: boolean;
      text: string;
    };
    value2?: {
      isPositive: boolean;
      text: string;
    };
  }>[];
}

export const DailyMetricsBlock: React.FC<DailyMetricsBlockProps> = ({ date, data }) => {
  return (
    <div className="flex flex-col rounded-[10px] border border-[#262626] bg-[#1E1E1E] text-white items-start p-[10px] gap-[20px] w-full h-full">
      {/* Date */}
      <h3 className="text-[20px] leading-[20px] font-semibold text-white tracking-[-0.03em]">
        {date}
      </h3>
      {data.map((item, i) => (
         <IndicatorList key={i} item={item} />
      ))}
    </div>
  );
};