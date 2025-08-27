import React from "react";
import { Icon } from "@iconify/react";
import { InfoTooltip } from "../../common/info-tooltip";
import { GrowthIndicator } from "../../common/growth-indicator";

interface MetricCardsProps {
  title: string;
  value1: string;
  value2?: string;
  change1: string;
  change2?: string;
  isPositive1: boolean;
  isPositive2?: boolean;
  subtitle?: string;
  bgColor?: string;
  width?: string;
  height?: string;
}

export function MetricCards({
  title,
  value1,
  value2,
  change1,
  change2,
  isPositive1,
  isPositive2,
  subtitle,
  bgColor,
  width = "406px",
  height = "137px",
}: MetricCardsProps) {
  const isLight = !!bgColor;
  const textColor = isLight ? "#111111" : "#FFFFFF";
  const textMutedColor = isLight ? "#11111180" : "#FFFFFF4D";

  return (
    <div
      className="border border-[#262626] rounded-[10px] p-[15px] flex flex-col justify-between items-start gap-[34px]"
      style={{ backgroundColor: bgColor || "#171717", color: textColor, width, height }}
    >
      {/* Верхняя часть */}
      <div className="flex items-start justify-between gap-[30px] self-stretch w-full">
        {/* Левая часть */}
        <div className="flex flex-col items-start gap-[5px] flex-1 basis-0 w-[253px] h-[38px]">
          <div className="flex flex-row items-end gap-[4px] h-[20px]">
            <h3
              className="text-[20px] font-semibold leading-[100%] tracking-[-0.03em]"
              style={{ color: textColor }}
            >
              {title}
            </h3>
            <InfoTooltip
              tooltipText={`Показатель ${title.toLowerCase()} отражает общую эффективность вашего магазина за выбранный период.`}
              tooltipLink="#"
              iconSize={17}
              iconColor={isLight ? "#292929" : "#EAEAEA"}
            />
          </div>

          {subtitle && (
            <div
              className="text-[14px] font-normal leading-[110%] tracking-[-0.03em]"
              style={{ color: textMutedColor }}
            >
              {subtitle}
            </div>
          )}
        </div>

        {/* Индикаторы роста */}
        <div className="flex flex-col items-end gap-[5px]">
           <GrowthIndicator isPositive={isPositive1} text={change1} />
           {change2 && typeof isPositive2 === "boolean" && (
             <GrowthIndicator isPositive={isPositive2} text={change2} />
           )}
        </div>
      </div>
      
      {/* Нижняя часть */}
      <div className="flex flex-col items-start">
       {/* Значение 1 */}
       <h2
         className="text-[36px] font-normal leading-[100%] tracking-[-0.06em] text-center"
         style={{ color: textColor }}
       >
         {value1}
       </h2>
       {/* Значение 2 */}
       {value2 && (
          <h2
           className="text-[36px] font-normal leading-[100%] tracking-[-0.06em] text-center"
           style={{ color: textColor }}
          >
           {value2}
          </h2>
       )}
      </div>
    </div>
  );
}
