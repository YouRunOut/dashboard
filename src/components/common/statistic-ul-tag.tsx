import React from "react";
import { Icon } from "@iconify/react";
import { GrowthIndicator } from "./growth-indicator";

type IndicatorItem = {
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
};

type IndicatorListProps = {
  item: IndicatorItem;
};

export const IndicatorList: React.FC<IndicatorListProps> = ({ item }) => {
  return (
    <div className="flex flex-col items-start pt-[2px] gap-[10px] border-t border-[#262626]">
      {/* caption */} 
      <div className="flex flex-col items-start gap-[4px] self-stretch w-full">
        {/* color tag */}
        <div className="flex flex-row items-center gap-[4px]">
          <div className="w-[10px] h-[10px] rounded-full" style={{ backgroundColor: item.color }} />
          <span className="text-[12px] text-white/30 font-normal leading-[110%] tracking-[-0.03em]">
            {item.name}
          </span>
        </div>
        {/* values */}
        <span className="text-white text-[16px] font-medium leading-[110%] tracking-[-0.03em] self-stretch">
          {item.text1}
          {item.text2 ? ` / ${item.text2}` : ""}
        </span>
      </div>
      
      {/* tags */}
      <div className="flex flex-row gap-[6px] w-[138px] h-[21px]">
        <GrowthIndicator isPositive={item.value1.isPositive} text={item.value1.text} />
         {item.value2 && <GrowthIndicator isPositive={item.value2.isPositive} text={item.value2.text} />}
      </div>
    </div>
  );
};