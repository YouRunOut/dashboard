import React from "react";
import { ListItem } from "../../common/list-item";
import { InfoTooltip } from "../../common/info-tooltip";


interface IndicatorsPanelProps {
  info?: { infoText: string, infoLink: string }
  width?: string;
  title: string;
  data?: Array<{ name: string; value1: string; value2?: string; }>;
  isLoading?: boolean;
}

export function IndicatorsPanel({ info, width, title, data, isLoading }: IndicatorsPanelProps) {
  
  return (
    <div
      className="default-block-style flex flex-col items-start gap-[20px] relative"
      style={{ width: width || "100%" }}
    >
      <div className="flex flex-row items-center gap-[4px]">
        <h3 className="leading-none text-[25px] font-medium text-white">
          {title}
        </h3>
        {info && (
          <InfoTooltip
            tooltipText={info.infoText}
            tooltipLink={info.infoLink}
            iconSize={17}
            iconColor={"#EAEAEA"}
          />
        )}
        
      </div>
      <div className="flex flex-col items-start gap-[5px] w-full">
        {data.map((data, index) => (
         <ListItem key={data.name} title={data.name} value1={data.value1} value2={data.value2 || ""} />
        ))}
      </div>
    </div>
  );
}