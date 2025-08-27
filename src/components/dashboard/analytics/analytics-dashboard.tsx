import React, { useState, useMemo } from "react";
import { MetricCards } from "./metric-cards";
import { StatisticsChart } from "./statistics-chart";
import { IndicatorsPanel } from "./indicators-panel";
import { BuyoutRateChart } from "./buyout-rate-chart";
import { SelectField } from "../../../components/common/select-field";
import { useFetchData } from "../../../hooks/useFetchData";

import chartData from "../../../data/chartData.json"

// Периоды для SelectField
const periods = [
  { key: "yesterday", name: "Вчера" },
  { key: "last7days", name: "7 дней" },
  { key: "last15days", name: "15 дней" },
  { key: "last30days", name: "30 дней" },
  { key: "last90days", name: "90 дней" },
  { key: "currentYear", name: "Год" }
];

interface AnalyticsDashboardProps {
  onLoadingStart?: () => void;
  onLoadingEnd?: () => void;
}

export function AnalyticsDashboard({ onLoadingStart, onLoadingEnd }: AnalyticsDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("last15days");

  // Получаем данные с сервера
  const { data: metrics, loading: isLoading, error } = useFetchData<any>({
    endpoint: "/dashboard/get_general_store_analytics",
    method: "POST",
    params: { period: selectedPeriod }, //period: selectedPeriod
    onLoadingStart,
    onLoadingEnd
  });

  // Название периода для отображения в карточках
  const selectedPeriodName = useMemo(
    () => periods.find((p) => p.key === selectedPeriod)?.name || periods[0].name,
    [selectedPeriod]
  );
  
  const sampleIndicators = [
    { name: "Выручка", value1: `0 ₽` },
    { name: "Продажи", value1: `0 шт` },
    { name: "Реклама", value1: `0 ₽` },
    { name: "Выкуплено", value1: `0 шт` },
    { name: "Процент выкупа", value1: `0 %` },
    { name: "Возвраты", value1: `0 шт` },
    { name: "Отмены", value1: `0 шт` },
    { name: "Вывод в топ", value1: `0 ₽` },
    { name: "Сумма выкупа", value1: `0 ₽` },
    { name: "Компенсация", value1: `0 ₽` },
    { name: "Трафареты", value1: `0 ₽` },
  ]
  // Страховка — пустой объект, если нет данных
  const safeMetrics = metrics || {};
  console.log("metrics in dashboard:", safeMetrics);

  return (
    <div className="flex flex-col items-start gap-[15px] self-stretch">
      {/* Заголовок и выбор периода */}
      <div className="flex justify-between items-center self-stretch px-0 py-[10px] pl-[15px]">
        <h1 className="heading-h1">Общая аналитика по магазину</h1>
        <SelectField
          options={periods}
          value={selectedPeriod}
          onChange={(value) => {
            if (typeof value === "string") {
              setSelectedPeriod(value);
            }
          }}
          placeholder="Выберите период"
          height={54}
          width={300}
        />
      </div>

      {/* Основная сетка */}
      <div className="flex gap-[15px]">
        {/* Левая колонка */}
        <div className="flex flex-col w-[1248px] h-[826px] gap-[15px]">
          {/* Верхние метрики */}
          <div className="w-[1248px] h-[137px] flex gap-[15px]">
            <MetricCards
              title="Чистая прибыль"
              value1={safeMetrics?.profit?.value1 || "0₽"}
              change1={safeMetrics?.profit?.change1 || "0%"}
              isPositive1={safeMetrics?.profit?.isPositive1 || false}
              subtitle={selectedPeriodName}
              bgColor="#2DFF93"
            />
            <MetricCards
              title="Расходы"
              value1={safeMetrics?.expenses?.value1 || "0₽"}
              change1={safeMetrics?.expenses?.change1 || "0%"}
              isPositive1={safeMetrics?.expenses?.isPositive1 || false}
              subtitle={selectedPeriodName}
              bgColor="#67E6FF"
            />
            <MetricCards
              title="CTR"
              value1={safeMetrics?.ctr?.value1 || "0%"}
              change1={safeMetrics?.ctr?.change1 || "0%"}
              isPositive1={safeMetrics?.ctr?.isPositive1 || false}
              subtitle={safeMetrics?.ctr?.subtitle || "0 кликов"}
            />
          </div>

          {/* График статистики */}
          <div className="w-full h-[474px]">
            <StatisticsChart
              data={chartData || []} //{safeMetrics?.chartData || []}
              isLoading={isLoading}
              period={selectedPeriod}
            />
          </div>

          {/* Нижние метрики */}
          <div className="flex gap-[15px]">
            <MetricCards
              title="Реклама"
              value1={safeMetrics?.advertising?.value1 || "0%"}
              change1={safeMetrics?.advertising?.change1 || "0%"}
              isPositive1={safeMetrics?.advertising?.isPositive1}
              change2={safeMetrics?.advertising?.change2 || ""}
              isPositive2={safeMetrics?.advertising?.isPositive2}
              subtitle={safeMetrics?.advertising?.subtitle}
              width="617px"
              height="187px"
            />
            <MetricCards
              title="Выкуплено товаров"
              value1={safeMetrics?.purchases?.value1 || "0₽"}
              value2={safeMetrics?.purchases?.value2 || "0 шт."}
              change1={safeMetrics?.purchases?.change1 || "0%"}
              isPositive1={safeMetrics?.purchases?.isPositive1}
              change2={safeMetrics?.purchases?.change2 || ""}
              isPositive2={safeMetrics?.purchases?.isPositive2}
              subtitle={selectedPeriodName}
              width="617px"
              height="187px"
            />
          </div>
        </div>

        {/* Правая колонка */} 
        <div className="flex flex-col items-start w-[301px] h-[826px] gap-[15px]">
          <IndicatorsPanel title={"Все показатели"} data={sampleIndicators} isLoading={isLoading} />  {/* data={safeMetrics?.indicators} */}
          <BuyoutRateChart data={safeMetrics?.buyoutRate} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
