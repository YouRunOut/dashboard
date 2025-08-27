import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TooltipCardProps {
  isOpen: boolean;
  tooltipText: string;
  tooltipLink?: string;
  anchorRef: React.RefObject<HTMLElement>;
  onClose: () => void;
}

export function TooltipCard({ isOpen, tooltipText, tooltipLink, anchorRef, onClose }: TooltipCardProps) {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (isOpen && anchorRef.current && tooltipRef.current) {
      const anchorRect = anchorRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      
      // Calculate initial position (below and to the left with 5px offset)
      let newTop = anchorRect.bottom + 5;
      let newLeft = anchorRect.left - 5;
      
      // Check if tooltip would go off screen to the right
      if (newLeft + tooltipRect.width > window.innerWidth) {
        newLeft = window.innerWidth - tooltipRect.width - 10;
      }
      
      // Check if tooltip would go off screen to the bottom
      if (newTop + tooltipRect.height > window.innerHeight) {
        newTop = anchorRect.top - tooltipRect.height - 5;
      }
      
      // Make sure it doesn't go off screen to the left
      if (newLeft < 10) {
        newLeft = 10;
      }
      
      setPosition({ top: newTop, left: newLeft });
    }
  }, [isOpen, anchorRef]);

  // Close tooltip when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <motion.div
      ref={tooltipRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className="fixed z-50"
      style={{
        top: position.top,
        left: position.left,
        width: "214px",
        maxWidth: "250px",
        borderRadius: "5px",
        padding: "10px",
        background: "#FFFFFF",
        border: "1px solid rgba(255, 255, 255, 0.3)",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)"
      }}
    >
      <div className="flex flex-col gap-[5px]">
        <p
          className="text-[#111111] text-[12px] font-normal leading-[110%]"
          style={{ letterSpacing: "-0.03em" }}
        >
          {tooltipText}
        </p>
        
        {tooltipLink && (
          <a
            href={tooltipLink}
            className="text-[#5967FF] text-[12px] font-normal leading-[110%] underline"
            style={{ letterSpacing: "-0.03em" }}
            onClick={(e) => e.stopPropagation()}
          >
            Подробнее
          </a>
        )}
      </div>
    </motion.div>
  );
}