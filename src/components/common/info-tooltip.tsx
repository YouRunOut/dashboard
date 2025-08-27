import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";

interface InfoTooltipProps {
  tooltipText: string;
  tooltipLink?: string;
  className?: string;
  iconSize?: number;
  iconColor?: string;
}

export function InfoTooltip({
  tooltipText,
  tooltipLink,
  className = "",
  iconSize = 19,
  iconColor = "#EAEAEA",
}: InfoTooltipProps) {
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const iconRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [positionClass, setPositionClass] = useState(
    "top-full left-full ml-[5px] mt-[5px]"
  );
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isTooltipOpen || !iconRef.current || !tooltipRef.current) return;

    const iconRect = iconRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let pos = "";

    // Горизонталь
    if (iconRect.right + tooltipRect.width + 10 > vw) {
      pos += " left-auto right-full mr-[5px]";
    } else {
      pos += " left-full ml-[5px]";
    }

    // Вертикаль
    if (iconRect.bottom + tooltipRect.height + 10 > vh) {
      pos += " top-auto bottom-full mb-[5px]";
    } else {
      pos += " top-full mt-[5px]";
    }

  setPositionClass(pos);

    return () => {
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
    
  }, [isTooltipOpen]);

  const handleMouseEnter = () => {
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    setIsTooltipOpen(true);
  };

  const handleMouseLeave = () => {
    hideTimeout.current = setTimeout(() => setIsTooltipOpen(false), 400);
  };

  return (
    <div className="relative">
      <div
        ref={iconRef}
        className={`cursor-pointer flex items-center justify-center ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Icon
          icon="lucide:info"
          width={iconSize}
          height={iconSize}
          color={iconColor}
          className={className}
        />
      </div>

      {isTooltipOpen && (
        <div
          ref={tooltipRef}
          className={`absolute w-[214px] max-w-[250px] h-auto p-[10px] rounded-[5px] gap-[5px] bg-white border border-[#FFFFFF4D] z-50 ${positionClass}`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <p className="font-inter text-[12px] leading-[110%] tracking-[-0.03em] text-[#111111]">
            {tooltipText}
          </p>
          {tooltipLink && (
            <a
              href={tooltipLink}
              className="block font-inter text-[12px] text-[#5967FF] underline mt-1"
            >
              Подробнее
            </a>
          )}
        </div>
      )}
    </div>
  );
}
