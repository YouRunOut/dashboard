import React from "react";
import { Card, CardBody, Skeleton } from "@heroui/react";
import { motion } from "framer-motion";

interface AbcAnalysisGroupProps {
  groupName: string;
  revenue: string;
  items: string;
  revenuePercent: string;
  itemsPercent: string;
  color: string;
  isLoading: boolean;
}

export function AbcAnalysisGroup({
  groupName,
  revenue,
  items,
  revenuePercent,
  itemsPercent,
  color,
  isLoading
}: AbcAnalysisGroupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <Card className="default-block-style border-none w-full">
        <CardBody className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-3 h-3 rounded-full`} style={{backgroundColor: color}}></div>
            <h3 className="text-xl font-medium text-white">Группа {groupName}</h3>
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-5 w-3/4 rounded-md" />
              <Skeleton className="h-5 w-1/2 rounded-md" />
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-[#FFFFFF4D] text-sm ml-6">Выручка</div>
              <div className="flex justify-between">
                <div className="text-white text-lg ml-6">{revenue}</div>
                <div className="text-white text-lg">{revenuePercent}</div>
              </div>
              <div className="flex justify-between">
                <div className="text-white text-lg ml-6">{items}</div>
                <div className="text-white text-lg">{itemsPercent}</div>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </motion.div>
  );
}