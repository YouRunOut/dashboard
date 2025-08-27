import React from "react";
import { Icon } from "@iconify/react";

interface GrowthIndicatorProps {
  isPositive: boolean;
  text: string;
}

export function GrowthIndicator({ isPositive, text }: GrowthIndicatorProps) {
  const indicatorColor = isPositive ? "#2DFF93" : "#ED5050";
  const iconName = isPositive ? "lucide:trending-up" : "lucide:trending-down";

  return (
    <div className="flex flex-row items-center justify-center px-[5px] h-[24px] w-[93px] bg-[#292929] rounded-[5px] gap-[5px]">
      <Icon
        icon={iconName}
        className="w-[24px] h-[24px]"
        style={{ color: indicatorColor }}
      />
      <span
        className="text-[16px] font-medium leading-[100%] tracking-[-0.03em]"
        style={{ color: indicatorColor }}
      >
        {text}
      </span>
    </div>
  );
}