import { decodeBase64ToTypedArray } from "./decodeBase64ToTypedArray"; // вспомогательная функция декодирования

type UnifiedChartItem = {
  date: string;
  title: string;
  legend: {
    name: string;
    color: string;
  };
  value: number;
};

type UnifiedChartData = {
  chartData: UnifiedChartItem[];
  selectedMetrics: string[]; // или отдельный массив элементов, если нужно
};

export function transformPlotlyToUnifiedChart(plotly: any) {
  const result: UnifiedChartItem[] = [];

  if (!plotly || !Array.isArray(plotly.data)) return [];

  plotly.data.forEach((trace: any) => {
    const { name: title, line, x, y } = trace;

    // Декодируем y.bdata
    const yDecoded = decodeBase64ToTypedArray(y.bdata, y.dtype);
    if (!yDecoded || !Array.isArray(x)) return;

    for (let i = 0; i < x.length; i++) {
      result.push({
        date: x[i].split("T")[0], // убрать миллисекунды
        title,
        legend: {
          name: title,
          color: line?.color || "#888",
        },
        value: yDecoded[i],
      });
    }
  });

  return result;
}
