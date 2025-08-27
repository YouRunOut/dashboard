import React from "react";
import { Icon } from "@iconify/react";

interface DocButtonProps {
  title: string;
  link?: string;
}

export const DocumentButton: React.FC<DocButtonProps> = ({ title, link }) => {
  const isDisabled = !link;

  return (
    <a
      href={link || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex flex-row items-center px-[15px] py-[15px] gap-[30px] w-[537px] h-[50px]
                  border border-[#262626] rounded-[5px] text-left
                  font-inter font-normal text-[16px] leading-[110%] tracking-[-0.03em]
                  ${isDisabled ? "bg-[#171717] opacity-30 cursor-not-allowed pointer-events-none" : "bg-[#171717] hover:bg-[#1E1E1E] transition-colors duration-150"}
                  text-[#2DFF93]`}
    >
      <span className="flex-grow">{title}</span>
      <Icon 
        icon="lucide:download" 
        className="w-[20px] h-[20px] flex-shrink-0"
      />
    </a>
  );
};
