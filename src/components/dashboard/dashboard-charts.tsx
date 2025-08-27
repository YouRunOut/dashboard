import React from "react";
import { CardBody, CardHeader, Divider, Tabs, Tab } from "@heroui/react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 18000, users: 1200 },
  { month: "Feb", revenue: 22000, users: 1400 },
  { month: "Mar", revenue: 19000, users: 1300 },
  { month: "Apr", revenue: 25000, users: 1500 },
  { month: "May", revenue: 27000, users: 1700 },
  { month: "Jun", revenue: 32000, users: 2000 },
  { month: "Jul", revenue: 29000, users: 1900 },
  { month: "Aug", revenue: 35000, users: 2200 },
  { month: "Sep", revenue: 38000, users: 2400 },
  { month: "Oct", revenue: 33000, users: 2100 },
  { month: "Nov", revenue: 39000, users: 2500 },
  { month: "Dec", revenue: 42000, users: 2700 }
];

export function DashboardCharts() {
  const [selected, setSelected] = React.useState("revenue");
  
  const formatValue = (value: number) => {
    if (selected === "revenue") {
      return `$${value.toLocaleString()}`;
    }
    return value.toLocaleString();
  };

  return (
    <>
      <CardHeader className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Performance Analytics</h3>
          <Tabs 
            selectedKey={selected} 
            onSelectionChange={setSelected as any}
            size="sm"
            color="primary"
          >
            <Tab key="revenue" title="Revenue" />
            <Tab key="users" title="Users" />
          </Tabs>
        </div>
      </CardHeader>
      <Divider />
      <CardBody>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={monthlyData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--heroui-primary))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--heroui-primary))" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--heroui-success))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--heroui-success))" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
              tickFormatter={formatValue}
            />
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--heroui-default-200))" />
            <Tooltip 
              formatter={(value: number) => [formatValue(value), selected === "revenue" ? "Revenue" : "Users"]}
              contentStyle={{ 
                backgroundColor: "hsl(var(--heroui-background))",
                borderColor: "hsl(var(--heroui-default-200))",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}
            />
            {selected === "revenue" ? (
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="hsl(var(--heroui-primary))" 
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
                animationDuration={1000}
                activeDot={{ r: 6 }}
              />
            ) : (
              <Area 
                type="monotone" 
                dataKey="users" 
                stroke="hsl(var(--heroui-success))" 
                fillOpacity={1} 
                fill="url(#colorUsers)" 
                animationDuration={1000}
                activeDot={{ r: 6 }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </CardBody>
    </>
  );
}