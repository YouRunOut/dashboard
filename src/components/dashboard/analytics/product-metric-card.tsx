import React from "react";
import { Card, CardBody, Skeleton } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface InventoryItem {
  location: string;
  quantity: string;
  value: string;
}

interface ProductMetricCardProps {
  title: string;
  value?: string;
  secondaryValue?: string;
  subtitle?: string;
  change?: string;
  changeValue?: string;
  isPositive?: boolean;
  isInventory?: boolean;
  inventory?: InventoryItem[];
  isLoading: boolean;
}

export function ProductMetricCard({
  title,
  value,
  secondaryValue,
  subtitle,
  change,
  changeValue,
  isPositive = true,
  isInventory = false,
  inventory = [],
  isLoading
}: ProductMetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full"
    >
      <Card className="default-block-style border-none w-full h-full">
        <CardBody className="flex flex-col justify-between p-0">
          {/* Header with title and icon */}
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <h3 className="text-[20px] font-semibold">
                {title}
              </h3>
              <Icon icon="lucide:info" className="text-sm" />
            </div>

            {/* Change indicator if provided */}
            {change && (
              <div className="flex items-center gap-1">
                <div className="growth-indicator">
                  <Icon 
                    icon={isPositive ? "lucide:trending-up" : "lucide:trending-down"} 
                    className={isPositive ? 'indicator-positive' : 'indicator-negative'}
                  />
                  <span className={`text-[16px] ${isPositive ? 'indicator-positive' : 'indicator-negative'}`}>
                    {change}
                  </span>
                </div>
                {changeValue && (
                  <div className="growth-indicator indicator-positive">
                    <span className="text-[16px]">{changeValue}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Subtitle if available */}
          {subtitle && (
            <div className="text-sm text-[#FFFFFF4D] mb-2">
              {subtitle}
            </div>
          )}

          {/* Content based on card type */}
          {isLoading ? (
            <Skeleton className="h-10 w-3/4 rounded-lg mt-auto" />
          ) : isInventory ? (
            // Inventory list
            <div className="mt-auto space-y-2">
              {inventory.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-[#FFFFFF4D]">{item.location}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-white text-base">{item.quantity}</span>
                    <span className="text-[#FFFFFF4D] text-base">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Standard value display
            <div className="mt-auto self-start">
              <h2 className="text-4xl font-normal">{value}</h2>
              {secondaryValue && (
                <h2 className="text-2xl font-normal text-[#FFFFFF4D]">{secondaryValue}</h2>
              )}
            </div>
          )}
        </CardBody>
      </Card>
    </motion.div>
  );
}