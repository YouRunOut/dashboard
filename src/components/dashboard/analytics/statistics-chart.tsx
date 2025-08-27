import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";

import { transformPlotlyToUnifiedChart } from "../../../utils/transformPlotlyToRecharts";
import { LegendLine } from "../../common/legend-line";
import { SelectField } from "../../common/select-field";
import { DailyMetricsBlock } from "../../common/daily-metrics-block";

interface UnifiedChartPoint {
  date: string;
  title: string;
  legend: { name: string; color: string };
  value: number;
}

interface StatisticsChartProps {
  data?: any;
  isLoading: boolean;
  period: string;
}

export function StatisticsChart({ data = [], isLoading, period }: StatisticsChartProps) {
  const isPlotlyFormat = data && !Array.isArray(data);
  const unifiedData: UnifiedChartPoint[] = useMemo(
    () => (isPlotlyFormat ? transformPlotlyToUnifiedChart(data) : data),
    [data]
  );

  // Все уникальные метрики
  const metricTitles = useMemo(() => {
    const titles = new Set<string>();
    unifiedData.forEach((point) => titles.add(point.title));
    return Array.from(titles);
  }, [unifiedData]);

  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(metricTitles.slice(0, 2)); // первые 2 по умолчанию

  const metricOptions = metricTitles.map((title) => ({
    key: title,
    name: title,
  }));

  const onSelectChange = (value: string | string[]) => {
    if (Array.isArray(value)) {
      setSelectedMetrics(value);
    } else if (typeof value === "string") {
      setSelectedMetrics([value]);
    } else {
      setSelectedMetrics([]);
    }
  };

  // Легенда
  const legendValues = useMemo(() => {
    return selectedMetrics.map((title) => {
      const point = unifiedData.find((p) => p.title === title);
      return {
        color: point?.legend.color || "#888",
        label: point?.legend.name || title,
        value: "",
      };
    });
  }, [selectedMetrics, unifiedData]);

  // Преобразуем в формат recharts
  const chartData = useMemo(() => {
    const grouped: Record<string, Record<string, any>> = {};
    unifiedData.forEach((point) => {
      if (!grouped[point.date]) grouped[point.date] = { date: point.date };
      if (selectedMetrics.includes(point.title)) {
        grouped[point.date][point.title] = point.value;
      }
    });
    return Object.values(grouped);
  }, [unifiedData, selectedMetrics]);

  // Цвета метрик
  const metricColors = useMemo(() => {
    const result: Record<string, string> = {};
    for (const title of selectedMetrics) {
      const point = unifiedData.find((p) => p.title === title);
      result[title] = point?.legend.color || "#888";
    }
    return result;
  }, [selectedMetrics, unifiedData]);

  // Порядок метрик для рендера (заливки снизу вверх, линии сверху вниз)
  const sortedMetrics = [...selectedMetrics];
  // Функция для безопасного id
  const makeSafeId = (title: string) => {
    return `gradient_${title.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_]/g, "")}`;
  };
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload || !payload.length) return null;
    return (
      <DailyMetricsBlock
        date={label}
        data={payload.map((entry: any) => {
          const value = entry.value;
          const formatted =
            typeof value === "number" ? `${value.toLocaleString()}₽` : String(value);
          return {
            name: entry.name || entry.dataKey,
            text1: formatted,
            color: metricColors[entry.dataKey] || "#888",
            value1: {
              isPositive: typeof value === "number" ? value >= 0 : true,
              text: formatted,
            },
          };
        })}
      />
    );
  };
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="w-full h-full gap-[15px] p-[15px]">

        {/* header */}
        <div className="flex justify-between items-center self-stretch mb-4">
          <div className="flex items-center gap-[15px]">
            <h3 className="text-xl font-medium text-white">Статистика</h3>
          </div>
          <SelectField
            multiple
            options={metricOptions}
            value={selectedMetrics}
            onChange={onSelectChange}
            placeholder="Выберите показатели"
            height={40}
            width={300}
          />
        </div>

        {/* graph */}
        <div className="h-[377px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis
                dataKey="date"
                tick={{ fill: "#FFFFFF4D" }}
                axisLine={{ stroke: "#374151" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#FFFFFF4D" }}
                axisLine={{ stroke: "#374151" }}
                tickLine={false}
                domain={[0, "dataMax + 10000"]}
              />
              <CartesianGrid stroke="#374151" vertical={false} strokeDasharray="3 3" />
              <Tooltip content={<CustomTooltip />} />

              // Градиенты
              <defs>
                {selectedMetrics.map((title) => {
                  const color = metricColors[title] || "#888";
                  const gradientId = makeSafeId(title);
                  return (
                    <linearGradient key={title} id={gradientId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                      <stop offset="95%" stopColor={color} stopOpacity={0.05} />
                    </linearGradient>
                  );
                })}
              </defs>

              // Слой 1 — заливки
              {sortedMetrics.map((title) => {
                const gradientId = makeSafeId(title);
                return (
                  <Area
                    key={`${title}-fill`}
                    type="monotone"
                    dataKey={title}
                    stroke="none"
                    fill={`url(#${gradientId})`}
                    isAnimationActive={false}
                  />
                );
              })}

              // Слой 2 — линии
              {[...sortedMetrics].reverse().map((title) => {
                const color = metricColors[title] || "#888";
                return (
                  <Area
                    key={`${title}-line`}
                    type="monotone"
                    dataKey={title}
                    stroke={color}
                    fill="none"
                    strokeWidth={2}
                    dot={{ stroke: color, strokeWidth: 2, r: 4, fill: "#171717" }}
                    activeDot={{ stroke: color, strokeWidth: 2, r: 6, fill: "#171717" }}
                  />
                );
              })}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* legend */}
        <div className="overflow-x-auto overflow-y-hidden">
          <div className="flex items-center gap-[15px]">
            {legendValues.map(({ color, label, value }) => (
              <LegendLine key={label} color={color} label={label} value={value} />
            ))}
          </div>
        </div>
        
      </div>
    </motion.div>
  );
}
