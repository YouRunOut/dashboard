import React, { useState, useEffect } from "react";
import { SelectField } from "../../../components/common/select-field";
import { AbcInfo } from "../../../components/common/abc-info";
import { InfoTooltip } from "../../common/info-tooltip";
import { MetricCards } from "./metric-cards";
import { CircleDiagram } from "./circle-diagram";
import { useFetchData } from "../../../hooks/useFetchData";
import { IndicatorsPanel } from "./indicators-panel";

// Define the available periods for the dropdown
const periods = [
  { key: "yesterday", name: "Вчера" },
  { key: "last7days", name: "7 дней" },
  { key: "last15days", name: "15 дней" },
  { key: "last30days", name: "30 дней" },
  { key: "last90days", name: "90 дней" },
  { key: "currentYear", name: "Год" },
];
const sampleIndicators = [
    { name: "На моем складе", value1: `0 шт₽`, value2: `0 ₽` },
    { name: "На складе МП", value1: `0 шт₽`, value2: `0 ₽` },
    { name: "В пути клиенту", value1: `0 шт₽`, value2: `0 ₽` },
  ]

interface ProductAnalyticsProps {
  onLoadingStart?: () => void;
  onLoadingEnd?: () => void;
}

export function ProductAnalytics({ onLoadingStart, onLoadingEnd }: ProductAnalyticsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("last15days");

  // Запрос данных с помощью кастомного хука
  const {
    data: metrics,
    loading,
    error,
  } = useFetchData<any>({
    endpoint: "/api/product-analytics",
    method: "GET",
    params: { period: selectedPeriod },
  });

  // Вызываем коллбеки загрузки
  useEffect(() => {
    if (loading) {
      onLoadingStart?.();
    } else {
      onLoadingEnd?.();
    }
  }, [loading, onLoadingStart, onLoadingEnd]);

  // Название выбранного периода
  const selectedPeriodName = periods.find((p) => p.key === selectedPeriod)?.name || periods[0].name;

  // Sample data для отображения при отсутствии ответа
  const sampleData = {
    averageCheck: {
      value: "5 348₽",
      change: "130.15%",
      isPositive: false,
      changeValue: "1250₽",
    },
    missedSales: {
      value: "2 108₽",
      items: "12 шт.",
      change: "130.15%",
      isPositive: false,
      changeValue: "1250₽",
    },
    averageRating: {
      value: "4.9/5",
      reviews: "1349 отзывов",
      change: "125.23%",
      isPositive: true,
    },
    inventory: {
      items: [
        { location: "На моем складе", quantity: "162 шт", value: "26 328₽" },
        { location: "На складе МП", quantity: "25 шт", value: "10 328₽" },
        { location: "В пути клиенту", quantity: "10 шт", value: "5 657₽" },
      ],
    },
    abcAnalysis: {
      groupA: {
        revenue: "53 257.42₽",
        items: "33 шт",
        revenuePercent: "80%",
        itemsPercent: "42%",
        color: "#2DFF93",
      },
      groupB: {
        revenue: "4 792.15₽",
        items: "11 шт",
        revenuePercent: "15%",
        itemsPercent: "29%",
        color: "#67E6FF",
      },
      groupC: {
        revenue: "1 345.42₽",
        items: "10 шт",
        revenuePercent: "5%",
        itemsPercent: "29%",
        color: "#5967FF",
      },
    },
  };

  // Выбираем реальные данные, если они пришли
  const data = metrics || sampleData;

  return (
    <div className="flex flex-col items-start gap-[15px] self-stretch">
      <div className="flex justify-between items-center self-stretch px-0 py-[10px] pl-[15px]">
        <h1 className="heading-h1">Аналитика по товарам</h1>
      </div>

      {/* Top Metric Cards */}
      <div className="flex gap-[15px]">
        <MetricCards
          title="Средний чек"
          value1={data.averageCheck.value || "0₽"}
          change1={metrics?.averageCheck?.change1 || "0%"}
          isPositive1={metrics?.averageCheck?.isPositive1}
          change2={metrics?.averageCheck?.change2 || "0%"}
          isPositive2={metrics?.averageCheck?.isPositive2}
          width="379px"
          height="226px"
        />
        <MetricCards
          title="Упущенные продажи"
          value1={data.missedSales.value || "0₽"}
          value2={data.missedSales.items || "0 шт."}
          change1={metrics?.purchases?.change1 || "0%"}
          isPositive1={metrics?.purchases?.isPositive1}
          change2={metrics?.purchases?.change2 || "0₽"}
          isPositive2={metrics?.purchases?.isPositive2}
          width="379px"
          height="226px"
        />
        <MetricCards
          title="Средний рейтинг"
          value1={data.averageRating.value || "0₽"}
          change1={metrics?.purchases?.change1 || "0%"}
          isPositive1={metrics?.purchases?.isPositive1}
          subtitle={data.averageRating.reviews}
          width="379px"
          height="226px"
        />
        {/* Inventory Card */}
        <IndicatorsPanel info={{infoText: "string", infoLink: "string"}} width="379px" title={"Товарный остаток"} data={sampleIndicators} isLoading={false} />
      </div>

      {/* ABC Analysis Section */}
      <div className="flex flex-col p-[15px] gap-[30px] w-[1564px] h-[586px] bg-[#171717] border border-[#262626] rounded-[15px]">
        {/* Top Section */}
        <div className="flex flex-row justify-between items-start w-full">
          <div className="flex flex-row items-center gap-[4px]">
            <h3 className="leading-none text-[25px] font-medium text-white">ABC анализ по выручке</h3>
            <InfoTooltip
              tooltipText={`Показатель ABC анализ отражает общую эффективность вашего магазина за выбранный период.`}
              tooltipLink="#"
              iconSize={17}
              iconColor={false ? "#292929" : "#EAEAEA"}
            />
          </div>
          {/* Period Selector Dropdown */}
          <SelectField
            options={periods}
            value={selectedPeriod}
            onChange={(value) => {
              if (typeof value === "string") {
                setSelectedPeriod(value);
              }
            }}
            placeholder="Выберите период"
            height={40}
            width={300}
          />
        </div>
        
         {/* Bottom Section */}
        <div className="flex flex-row justify-between items-center gap-[30px] w-full h-[486px]">
          {/* ABC Group Cards */}
          <div className="flex flex-col justify-center items-start gap-[15px] mx-auto">
            <AbcInfo
              title="Группа А"
              color="#2DFF93"
              subtitle="Выручка"
              text1="53 257.42₽"
              text2="21 шт"
              value1="80%"
              value2="75%"
            />
            <AbcInfo
              title="Группа B"
              color="#67E6FF"
              subtitle="Выручка"
              text1="34 121.10₽"
              text2="15 шт"
              value1="65%"
              value2="50%"
            />
            <AbcInfo
              title="Группа C"
              color="#FF8A65"
              subtitle="Выручка"
              text1="12 845.77₽"
              text2="6 шт"
              value1="40%"
              value2="25%"
            />
          </div>
          {/* Circular Charts */}
          <div className="flex flex-row justify-center items-center px-[75px] gap-[50px] w-[1060px] h-[430px]">
            <div className="relative w-[430px] h-[430px]">
              <CircleDiagram
                title="Динамика в ₽"
                values={[
                  {
                    value: data.abcAnalysis.groupA.revenue.replace(/[^0-9.]/g, ""),
                    label: "Группа A",
                    color: "#2DFF93",
                  },
                  {
                    value: data.abcAnalysis.groupB.revenue.replace(/[^0-9.]/g, ""),
                    label: "Группа B",
                    color: "#67E6FF",
                  },
                  {
                    value: data.abcAnalysis.groupC.revenue.replace(/[^0-9.]/g, ""),
                    label: "Группа C",
                    color: "#5967FF",
                  },
                ]}
                size={430}
              />
            </div>
            <div className="relative w-[430px] h-[430px]">
              <CircleDiagram
                title="Динамика в шт"
                values={[
                  { value: parseInt(data.abcAnalysis.groupA.items), label: "Группа A", color: "#2DFF93" },
                  { value: parseInt(data.abcAnalysis.groupB.items), label: "Группа B", color: "#67E6FF" },
                  { value: parseInt(data.abcAnalysis.groupC.items), label: "Группа C", color: "#5967FF" },
                ]}
                size={430}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}