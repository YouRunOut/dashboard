import React from "react";
import { Icon } from "@iconify/react";
import { SecondaryButton } from "./secondary-button";

interface ReportItemProps {
  requestDate: string;
  requestPeriod: string;
  onDownload: () => void;
}

export const ReportItem: React.FC<ReportItemProps> = ({
  requestDate,
  requestPeriod,
  onDownload
}) => {
  return (
    <div 
      className="flex w-full py-[15px] px-0 justify-between items-center border-b border-[#262626]"
    >
      {/* Request Date */}
      <div 
        className="flex h-[50px] max-w-[352px] p-[15px] justify-center items-center gap-[8px] text-white"
      >
        {requestDate}
      </div>
      
      {/* Request Period */}
      <div 
        className="flex h-[50px] max-w-[352px] p-[15px] justify-center items-center gap-[8px] flex-1 text-white"
      >
        {requestPeriod}
      </div>
      
      {/* Download Button */}
      <SecondaryButton 
        className="flex p-[10px_40px] justify-center items-center gap-[5px]"
        onPress={onDownload}
        startContent={<Icon icon="lucide:download" className="text-inherit" />}
      >
        Скачать
      </SecondaryButton>
    </div>
  );
};