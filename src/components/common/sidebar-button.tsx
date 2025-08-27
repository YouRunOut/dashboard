import React from "react";
import { Icon } from "@iconify/react";

type SidebarButtonProps = {
  name: string;
  icon: string;
  tab: string;
  isActive?: boolean;
  isDisabled?: boolean;
  onClick?: () => void;
};

export const SidebarButton: React.FC<SidebarButtonProps> = ({
  name,
  icon,
  isActive = false,
  isDisabled = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={isDisabled}
      className={`
        flex flex-row items-center px-[10px] py-[8px] gap-[10px] w-full h-[40px] rounded-[8px]
        ${isDisabled ? "opacity-20 cursor-not-allowed" : ""}
        ${isActive ? "bg-[#2DFF93] text-[#111111]" : "text-white hover:bg-[#292929]"}
        ${!isActive && !isDisabled ? "transition-colors duration-200" : ""}
      `}
    >
      <Icon
        icon={icon}
        width={24}
        height={24}
        className={`flex-none ${isActive ? "text-[#111111]" : "text-white"}`}
      />
      <span
        className={`
          font-inter font-medium text-[14px] leading-[110%] tracking-[-0.03em] flex-none
          ${isActive ? "text-[#111111]" : "text-white"}
        `}
      >
        {name}
      </span>
    </button>
  );
};