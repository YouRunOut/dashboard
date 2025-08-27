import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CircleDiagramValue {
  value: number;
  label: string;
  color: string;
}

interface CircleDiagramProps {
  title: string;
  values: CircleDiagramValue[];
  size?: number;
  className?: string;
}

export function CircleDiagram({ title, values, size = 430, className = "" }: CircleDiagramProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = values.reduce((sum, item) => sum + item.value, 0);
  const items = values.map(item => ({
    ...item,
    percentage: total > 0 ? (item.value / total) * 100 : 0,
    angle: total > 0 ? (item.value / total) * 360 : 0
  }));

  // Автоматически подбираем толщину и расстояние
const ringCount = values.length;
const spacing = size * 0.02;
const R = size / 2;
const totalSpacing = (ringCount - 1) * spacing;
const rawStrokeWidth = (R - totalSpacing) / ringCount;
const strokeWidth = Math.min(rawStrokeWidth, size * 0.05); // Ограничиваем толщину

const rings = Array.from({ length: ringCount }).map((_, i) => {
  const radius = R - i * (strokeWidth + spacing);
  const diameter = radius * 2;
  return {
    diameter,
    strokeWidth
  };
});


  const calculateTooltipPosition = (index: number, angle: number) => {
    const ring = rings[index];
    const radius = (ring.diameter - ring.strokeWidth) / 2;
    const angleInRadians = (angle - 90) * (Math.PI / 180);
    const x = radius * Math.cos(angleInRadians) + size / 2;
    const y = radius * Math.sin(angleInRadians) + size / 2;
    return { x, y };
  };

  const formatValue = (value: number) =>
    new Intl.NumberFormat("ru-RU", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value) + " ₽";

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute top-0 left-0">
        {rings.map((ring, index) => (
          <circle
            key={`bg-${index}`}
            cx={size / 2}
            cy={size / 2}
            r={(ring.diameter - ring.strokeWidth) / 2}
            fill="none"
            stroke="#1E1E1E"
            strokeWidth={ring.strokeWidth}
          />
        ))}

        {items.map((item, index) => {
          const ring = rings[index];
          const radius = (ring.diameter - ring.strokeWidth) / 2;
          const circumference = 2 * Math.PI * radius;
          const strokeDasharray = circumference;
          const strokeDashoffset = circumference * (1 - item.percentage / 100);

          return (
            <circle
              key={`progress-${index}`}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={item.color}
              strokeWidth={ring.strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{
                transformOrigin: "center",
                transform: "rotate(-90deg)"
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          );
        })}
      </svg>

      {/* Tooltips */}
      {items.map((item, index) => {
        const tooltipPos = calculateTooltipPosition(index, item.angle);

        return (
          <AnimatePresence key={`tooltip-${index}`}>
            {hoveredIndex === index && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute z-10 flex flex-col justify-center items-start p-[5px] bg-white rounded-[5px] pointer-events-none"
                style={{
                  left: tooltipPos.x,
                  top: tooltipPos.y,
                  minWidth: "77px",
                  height: "40px",
                  transform: "translate(-50%, -50%)"
                }}
              >
                <span className="text-[#111111] text-[14px] font-medium leading-[110%] tracking-[-0.03em] whitespace-nowrap">
                  {formatValue(item.value)}
                </span>
                <span className="text-[rgba(17,17,17,0.5)] text-[14px] font-medium leading-[110%] tracking-[-0.03em]">
                  {Math.round(item.percentage)}%
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        );
      })}

      <div
        className="absolute font-sans font-medium text-[14px] leading-[110%] tracking-[-0.03em] text-white text-center z-10"
        style={{
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)"
        }}
      >
        {title}
      </div>
    </div>
  );
}
