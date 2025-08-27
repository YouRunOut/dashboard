import React, { useState, useMemo } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import { SelectField } from "../../../components/common/select-field";
import { useFetchData } from "../../../hooks/useFetchData";
import { MetricCards } from "../analytics/metric-cards";
import { StatisticsChart } from "../analytics/statistics-chart";
import { IndicatorsPanel } from "../analytics/indicators-panel";
import { BuyoutRateChart } from "../analytics/buyout-rate-chart";

// Опции периодов
const periods = [
  { key: "yesterday", name: "Вчера" },
  { key: "last7days", name: "7 дней" },
  { key: "last15days", name: "15 дней" },
  { key: "last30days", name: "30 дней" },
  { key: "last90days", name: "90 дней" },
  { key: "currentYear", name: "Год" }
];

interface ProductAnalyticsDetailProps {
  productId?: string;
  onBack?: () => void;
}

export function ProductAnalyticsDetail({ productId, onBack }: ProductAnalyticsDetailProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("last15days");

  const { data: productData, loading: isLoading } = useFetchData<any>({
    endpoint: "/api/product-analytics", // 🔁 укажи актуальный эндпоинт
    method: "POST",
    body: {
      productId: productId || "default",
      period: selectedPeriod
    }
  });

  const selectedPeriodName = useMemo(() => {
    return periods.find(p => p.key === selectedPeriod)?.name || "Период";
  }, [selectedPeriod]);

  const chartData = productData?.statistics || [];
  const buyoutData = productData?.buyoutRate ?? { data: [], change: "", valueChange: "", isPositive: false };
  const otherMetrics = productData?.otherMetrics ?? [];

  return (
    <div className="flex flex-col items-start gap-[15px] self-stretch">
      {/* Заголовок */}
      <div className="flex justify-between items-center self-stretch px-0 py-[10px] pl-[15px]">
        <h1 className="heading-h1">Общая аналитика по магазину</h1>
        <SelectField
          options={periods}
          value={selectedPeriod}
          onChange={(value) => {
            if (typeof value === "string") setSelectedPeriod(value);
          }}
          placeholder="Выберите период"
          height={54}
          width={300}
        />
      </div>

      <div className="flex gap-[15px]">
        {/* Левая колонка */}
        <div className="flex flex-col w-[1248px] h-[826px] gap-[15px]">
          <div className="w-[1248px] h-[137px] flex gap-[15px]">
            <MetricCards
              title="Чистая прибыль"
              value1="0₽"
              change1="0%"
              isPositive1={false}
              subtitle={selectedPeriodName}
              bgColor="#2DFF93"
            />
            <MetricCards
              title="Расходы"
              value1="0₽"
              change1="0%"
              isPositive1={false}
              subtitle={selectedPeriodName}
              bgColor="#67E6FF"
            />
            <MetricCards
              title="CTR"
              value1="0₽"
              change1="0%"
              isPositive1={false}
              subtitle="0 кликов"
            />
          </div>

          <div className="w-full h-[474px]">
            <StatisticsChart
              data={chartData}
              isLoading={isLoading}
              period={selectedPeriod}
            />
          </div>
        </div>

        {/* Правая колонка */}
        <div className="flex flex-col items-start w-[301px] h-[826px] gap-[15px]">
          <BuyoutRateChart
            data={buyoutData}
            isLoading={isLoading}
          />
          <IndicatorsPanel
            data={otherMetrics}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
