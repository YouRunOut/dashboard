import React from "react";
import { Card, CardBody, Skeleton } from "@heroui/react";
import { motion } from "framer-motion";

interface ChartDataItem {
  group: string;
  value: number;
  color: string;
}

interface CircularProgressChartProps {
  title: string;
  data: ChartDataItem[];
  isLoading: boolean;
}

export function CircularProgressChart({ title, data, isLoading }: CircularProgressChartProps) {
  const size = 300;
  const strokeWidth = 30;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Sort data by value in descending order
  const sortedData = [...data].sort((a, b) => b.value - a.value);
  
  // Calculate stroke dasharray and dashoffset for each segment
  let currentOffset = 0;
  const segments = sortedData.map(item => {
    const dasharray = (item.value / 100) * circumference;
    const segment = {
      color: item.color,
      dasharray: dasharray,
      dashoffset: currentOffset
    };
    currentOffset += dasharray;
    return segment;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full"
    >
      <Card className="default-block-style border-none w-full h-full">
        <CardBody className="flex flex-col items-center justify-center p-4">
          <h3 className="text-xl font-medium text-white self-center mb-4">{title}</h3>
          
          {isLoading ? (
            <Skeleton className="h-[300px] w-[300px] rounded-full" />
          ) : (
            <div className="relative" style={{ width: size, height: size }}>
              {/* SVG for circular progress */}
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <g transform={`rotate(-90 ${size/2} ${size/2})`}>
                  {/* Background circle */}
                  <circle
                    cx={size/2}
                    cy={size/2}
                    r={radius}
                    fill="none"
                    stroke="#2A2A2A"
                    strokeWidth={strokeWidth}
                  />
                  
                  {/* Data segments */}
                  {segments.map((segment, index) => (
                    <circle
                      key={index}
                      cx={size/2}
                      cy={size/2}
                      r={radius}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth={strokeWidth}
                      strokeDasharray={`${segment.dasharray} ${circumference - segment.dasharray}`}
                      strokeDashoffset={-segment.dashoffset}
                      strokeLinecap="butt"
                    />
                  ))}
                </g>
              </svg>
              
              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-white text-sm">Группы</span>
                <div className="flex items-center gap-2 mt-2">
                  {sortedData.map((item, index) => (
                    <div key={index} className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                      <span className="text-white text-xs">{item.group}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </motion.div>
  );
}