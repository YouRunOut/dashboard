import React from "react";
import { Card, CardBody, Skeleton } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { InfoTooltip } from "../../common/info-tooltip";

interface BottomMetricsProps {
  type: "advertising" | "purchases";
  title: string;
  value: string;
  change: string;
  changeValue: string;
  subtitle?: string;
  quantity?: string;
  period?: string;
  isLoading: boolean;
}

export function BottomMetrics({
  type,
  title,
  value,
  change,
  changeValue,
  subtitle,
  quantity,
  period,
  isLoading
}: BottomMetricsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="default-block-style w-[617px] h-[187px]">
        <CardBody className="flex flex-col justify-between p-0">
          {/* Header with title and info icon */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-medium text-white">{title}</h3>
              <InfoTooltip 
                  tooltipText={`Показатель ${title.toLowerCase()} отражает общую эффективность вашего магазина за выбранный период.`}
                  tooltipLink="#"
              />
            </div>
            
            {/* Status indicators - updated with proper styling */}
            <div className="flex flex-col items-end gap-1">
              <div className="growth-indicator indicator-negative">
                <Icon 
                  icon="lucide:trending-up" 
                  className="text-xs"
                />
                <span>{change}</span>
              </div>
              <div className="growth-indicator indicator-positive">
                <Icon 
                  icon="lucide:trending-up" 
                  className="text-xs"
                />
                <span>{changeValue}</span>
              </div>
            </div>
          </div>

          {/* Subtitle text */}
          {subtitle && (
            <div className="text-sm secondary-text mt-1">
              {subtitle}
            </div>
          )}
          
          {/* Period text */}
          {period && (
            <div className="text-sm secondary-text mt-1">
              за {period.toLowerCase()}
            </div>
          )}

          {/* Value display - removed bold from values */}
          {isLoading ? (
            <Skeleton className="h-10 w-3/4 rounded-lg mt-4" />
          ) : (
            <div className={`mt-auto ${quantity ? 'flex flex-col' : ''}`}>
              <h2 className="text-4xl">{value}</h2>
              {quantity && (
                <div className="text-4xl text-gray-300">{quantity}</div>
              )}
            </div>
          )}
        </CardBody>
      </Card>
    </motion.div>
  );
}