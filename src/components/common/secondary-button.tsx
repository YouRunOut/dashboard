import React from "react";
import { Button, ButtonProps } from "@heroui/react";

interface SecondaryButtonProps extends ButtonProps {
  children: React.ReactNode;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  children,
  isDisabled,
  className,
  ...props
}) => {
  return (
    <Button
      {...props}
      isDisabled={isDisabled}
      className={`
        rounded-[5px] border border-[#2DFF93] text-[#2DFF93] bg-transparent
        transition-colors duration-200 
        hover:bg-[#2DFF93] hover:text-black
        ${isDisabled ? "opacity-30" : ""}
        font-sans text-[16px] not-italic font-normal leading-[16px] tracking-[-0.48px]
        ${className}
      `}
    >
      {children}
    </Button>
  );
};