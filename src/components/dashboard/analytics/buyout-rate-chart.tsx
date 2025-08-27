import React from "react";
import { Skeleton } from "@heroui/react";
import { InfoTooltip } from "../../common/info-tooltip";
import { LegendLine } from "../../common/legend-line";
import { CircleDiagram } from "./circle-diagram";

interface RateItem {
  value: number;
  unit: string;
  color: string;
}

interface BuyoutRateChartProps {
  data?: {
    buyoutRate: RateItem;
    returnRate: RateItem;
    cancelRate: RateItem;
  };
  isLoading: boolean;
}

const sampleData = {
  buyoutRate: {
    value: 90,
    unit: "%",
    color: "#2DFF93",
  },
  returnRate: {
    value: 6,
    unit: "%",
    color: "#3B82F6",
  },
  cancelRate: {
    value: 4,
    unit: "%",
    color: "#67E6FF",
  },
};

export function BuyoutRateChart({ data, isLoading }: BuyoutRateChartProps) {
  const chartData = data || sampleData;

  const values = [
    {
      label: "Процент выкупа",
      value: chartData.buyoutRate.value,
      unit: chartData.buyoutRate.unit,
      color: chartData.buyoutRate.color,
    },
    {
      label: "Возврат",
      value: chartData.returnRate.value,
      unit: chartData.returnRate.unit,
      color: chartData.returnRate.color,
    },
    {
      label: "Отмена",
      value: chartData.cancelRate.value,
      unit: chartData.cancelRate.unit,
      color: chartData.cancelRate.color,
    },
  ];

  return (
    <div className="default-block-style flex flex-col items-center w-full gap-[20px] p-[15px] flex-1 self-stretch">
      {/* Заголовок */}
      <div className="flex items-center w-full gap-[4px]">
        <h3 className="text-[25px] font-medium leading-[25px] text-white tracking-[-0.05em]">
          Процент выкупа
        </h3>
        <InfoTooltip
          tooltipText="Сколько заказов выкупили покупатели из общего числа заказов. Помогает оценить покупательскую способность."
          tooltipLink="/buyout-rate-info"
        />
      </div>

      {/* Легенда */}
      <div className="flex flex-col justify-center items-start gap-[5px] w-full">
        {values.map((item) => (
          <LegendLine
            key={item.label}
            color={item.color}
            label={item.label}
            value={`${item.value}${item.unit}`}
          />
        ))}
      </div>

      {/* Диаграмма или Skeleton */}
      {isLoading ? (
        <div className="flex justify-center">
          <Skeleton className="h-[180px] w-[180px] rounded-full" />
        </div>
      ) : (
        <div className="flex justify-center items-center">
          <CircleDiagram title="Общий процент" values={values} size={241} />
        </div>
      )}
    </div>
  );
}
