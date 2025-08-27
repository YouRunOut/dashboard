import React, { useState } from "react";
import { Card, CardBody, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip
} from "recharts";
import { InfoTooltip } from "../../common/info-tooltip";

// Sample chart data - matches the screenshot
const chartData = [
  { date: "04.06", revenue: 10000, profit: 5000, sales: 8000, expenses: 3000, other1: 2000, other2: 1500 },
  { date: "05.06", revenue: 15000, profit: 7500, sales: 12000, expenses: 4500, other1: 3000, other2: 2000 },
  { date: "06.06", revenue: 25000, profit: 15000, sales: 20000, expenses: 10000, other1: 8000, other2: 5000 },
  { date: "07.06", revenue: 42000, profit: 30000, sales: 35000, expenses: 15000, other1: 12000, other2: 9000 },
  { date: "08.06", revenue: 55000, profit: 40000, sales: 47000, expenses: 22000, other1: 18000, other2: 15000 },
  { date: "09.06", revenue: 48000, profit: 35000, sales: 40000, expenses: 18000, other1: 15000, other2: 12000 },
  { date: "10.06", revenue: 32000, profit: 22000, sales: 28000, expenses: 14000, other1: 10000, other2: 8000 },
  { date: "11.06", revenue: 38000, profit: 28000, sales: 32000, expenses: 16000, other1: 14000, other2: 11000 },
  { date: "12.06", revenue: 28000, profit: 20000, sales: 24000, expenses: 12000, other1: 9000, other2: 7000 },
  { date: "13.06", revenue: 22000, profit: 15000, sales: 18000, expenses: 9000, other1: 7000, other2: 5000 },
  { date: "14.06", revenue: 30000, profit: 22000, sales: 25000, expenses: 12000, other1: 10000, other2: 8000 },
  { date: "15.06", revenue: 42000, profit: 32000, sales: 36000, expenses: 18000, other1: 16000, other2: 12000 },
];

const periods = [
  { key: "last15days", name: "Последние 15 дней" },
  { key: "last30days", name: "Последние 30 дней" },
  { key: "last90days", name: "Последние 90 дней" },
  { key: "currentMonth", name: "Текущий месяц" },
  { key: "previousMonth", name: "Предыдущий месяц" },
  { key: "currentYear", name: "Текущий год" }
];

export function FinancePanel() {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("last15days");
  const [activeChartTab, setActiveChartTab] = useState<'profit' | 'expenses'>('profit');
  
  // Find the selected period name for display
  const selectedPeriodName = periods.find(p => p.key === selectedPeriod)?.name || periods[0].name;

  return (
    <div 
      className="flex w-[1564px] flex-col items-start gap-[15px]"
      style={{ background: 'transparent' }}
    >
      {/* Header Block */}
      <div className="flex justify-between items-center self-stretch">
        <h1 className="text-[24px] font-bold text-white">Финансы</h1>
        
        {/* Period Selector Dropdown */}
        <Dropdown>
          <DropdownTrigger>
            <div className="flex w-[250px] p-[10px_15px] justify-between items-center rounded-[10px] border border-[#262626] bg-[#1E1E1E] cursor-pointer">
              <span className="text-white">{selectedPeriodName}</span>
              <Icon icon="lucide:chevron-down" className="text-white" />
            </div>
          </DropdownTrigger>
          <DropdownMenu 
            aria-label="Выберите период" 
            className="bg-[#1E1E1E] text-white border-[#262626] rounded-[8px]"
            onAction={(key) => setSelectedPeriod(key as string)}
          >
            {periods.map((period) => (
              <DropdownItem 
                key={period.key} 
                className="text-white hover:bg-[#2A2A2A]"
              >
                {period.name}
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>
      </div>
      
      {/* Top Financial Summary Block */}
      <div className="flex self-stretch gap-[15px]">
        {/* Card: Мой баланс */}
        <div className="w-[519px] h-[185px] rounded-[15px] bg-[#171717] p-[20px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <h3 className="text-[#00FF84] font-medium">Мой баланс</h3>
              <InfoTooltip 
                tooltipText="Текущий баланс вашего счета с учетом всех транзакций."
                tooltipLink="#"
              />
            </div>
            
            <div className="flex items-center gap-1">
              <Icon icon="lucide:trending-up" className="text-[#00FF84] text-sm" />
              <span className="text-[#00FF84]">+125.23%</span>
            </div>
          </div>
          
          <div className="mt-auto">
            <h2 className="text-[40px] font-normal text-[#00FF84]">3 404 987₽</h2>
          </div>
        </div>
        
        {/* Card: Чистая прибыль */}
        <div className="w-[519px] h-[185px] rounded-[15px] bg-[#00FF84] p-[20px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <h3 className="text-[#111] font-medium">Чистая прибыль</h3>
              <InfoTooltip 
                tooltipText="Чистая прибыль после вычета всех расходов и налогов."
                tooltipLink="#"
                className="text-[#111]"
              />
            </div>
            
            <div className="flex flex-col gap-[5px] items-end">
              <div className="flex items-center gap-1 bg-[#111] rounded-md px-2 py-1">
                <Icon icon="lucide:trending-up" className="text-[#00FF84] text-xs" />
                <span className="text-[#00FF84] text-sm">130.15%</span>
              </div>
              <div className="text-sm text-[#111]">1250₽</div>
            </div>
          </div>
          
          <div className="mt-auto">
            <h2 className="text-[40px] font-normal text-[#111]">338 404₽</h2>
          </div>
          
          {/* List of profit metrics */}
          <div className="mt-2">
            <div className="grid grid-cols-1 gap-1">
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Выручка</span>
                  <InfoTooltip 
                    tooltipText="Общая сумма поступлений от продаж товаров."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>34 643 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Рентабельность</span>
                  <InfoTooltip 
                    tooltipText="Процентное отношение прибыли к выручке."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>96%</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Продажи</span>
                  <InfoTooltip 
                    tooltipText="Общая сумма завершенных продаж за период."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>24 643 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Выплаты МП</span>
                  <InfoTooltip 
                    tooltipText="Сумма выплат от маркетплейса за указанный период."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>3 643 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Упущенная выручка</span>
                  <InfoTooltip 
                    tooltipText="Приблизительная сумма упущенных продаж из-за отказов и отмен."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>643 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Окупаемость инвестиций</span>
                  <InfoTooltip 
                    tooltipText="Процентное соотношение прибыли к вложенным средствам."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>96%</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Card: Расходы */}
        <div className="w-[519px] h-[185px] rounded-[15px] bg-[#67E6FF] p-[20px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <h3 className="text-[#111] font-medium">Расходы</h3>
              <InfoTooltip 
                tooltipText="Общая сумма расходов за указанный период."
                tooltipLink="#"
                className="text-[#111]"
              />
            </div>
            
            <div className="flex flex-col gap-[5px] items-end">
              <div className="flex items-center gap-1 bg-[#111] rounded-md px-2 py-1">
                <Icon icon="lucide:trending-up" className="text-[#67E6FF] text-xs" />
                <span className="text-[#67E6FF] text-sm">130.15%</span>
              </div>
              <div className="text-sm text-[#111]">1250₽</div>
            </div>
          </div>
          
          <div className="mt-auto">
            <h2 className="text-[40px] font-normal text-[#111]">130 532₽</h2>
          </div>
          
          {/* List of expense metrics */}
          <div className="mt-2">
            <div className="grid grid-cols-1 gap-1">
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Реклама</span>
                  <InfoTooltip 
                    tooltipText="Расходы на рекламные кампании."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>34 643 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Себестоимость товаров</span>
                  <InfoTooltip 
                    tooltipText="Затраты на закупку и производство товаров."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>4 643 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Комиссии МП</span>
                  <InfoTooltip 
                    tooltipText="Комиссии маркетплейса за продажи."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>1 404 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Логистика</span>
                  <InfoTooltip 
                    tooltipText="Расходы на доставку и хранение товаров."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>1 404 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Штрафы</span>
                  <InfoTooltip 
                    tooltipText="Штрафы и пени от маркетплейса."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>404 ₽</span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-[#111111]">
                <div className="flex items-center gap-1">
                  <span>Прочие расходы</span>
                  <InfoTooltip 
                    tooltipText="Другие расходы, связанные с бизнесом."
                    tooltipLink="#"
                    className="text-[#111]"
                  />
                </div>
                <span>5 404 ₽</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Graph Section — Статистика */}
      <div className="flex flex-col items-start w-full h-full bg-transparent pt-[20px] gap-[15px]">
        <div className="flex justify-between items-center w-full">
          <h3 className="text-xl font-bold text-white">Статистика</h3>
          
          {/* Toggle Buttons */}
          <div className="flex gap-[10px]">
            <Button
              className={`px-4 py-2 rounded-[5px] ${activeChartTab === 'profit' ? 'bg-[#00FF84] text-[#111]' : 'bg-[#262626] text-white'}`}
              onPress={() => setActiveChartTab('profit')}
            >
              Прибыль
            </Button>
            <Button
              className={`px-4 py-2 rounded-[5px] ${activeChartTab === 'expenses' ? 'bg-[#00FF84] text-[#111]' : 'bg-[#262626] text-white'}`}
              onPress={() => setActiveChartTab('expenses')}
            >
              Расходы
            </Button>
          </div>
        </div>
        
        {/* Chart */}
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00FF84" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#00FF84" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#67E6FF" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#67E6FF" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="colorOther1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="colorOther2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EC4899" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#EC4899" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              
              <CartesianGrid stroke="#374151" vertical={false} strokeDasharray="3 3" />
              
              <XAxis 
                dataKey="date" 
                tick={{ fill: '#FFFFFF4D' }}
                axisLine={{ stroke: '#374151' }} 
                tickLine={false}
              />
              
              <YAxis 
                tick={{ fill: '#FFFFFF4D' }}
                axisLine={{ stroke: '#374151' }} 
                tickLine={false}
                domain={[0, 60000]}
              />
              
              <RechartsTooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="p-3 bg-[#1E1E1E] border border-[#262626] rounded-md shadow-lg">
                        <p className="text-white font-medium mb-1">{label}</p>
                        {payload.map((entry, index) => (
                          <div key={index} className="flex justify-between items-center text-sm">
                            <div className="flex items-center gap-1">
                              <div 
                                className="w-2 h-2 rounded-full" 
                                style={{ backgroundColor: entry.color }} 
                              />
                              <span className="text-gray-300">{entry.name}</span>
                            </div>
                            <span className="text-white">{entry.value.toLocaleString()} ₽</span>
                          </div>
                        ))}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              
              {activeChartTab === 'profit' ? (
                <>
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Выручка"
                    stroke="#00FF84"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    strokeWidth={2}
                    dot={{ stroke: '#00FF84', strokeWidth: 2, r: 3, fill: '#1E1E1E' }}
                    activeDot={{ stroke: '#00FF84', strokeWidth: 2, r: 4, fill: '#1E1E1E' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="profit"
                    name="Прибыль"
                    stroke="#3B82F6"
                    fillOpacity={1}
                    fill="url(#colorProfit)"
                    strokeWidth={2}
                    dot={{ stroke: '#3B82F6', strokeWidth: 2, r: 3, fill: '#1E1E1E' }}
                    activeDot={{ stroke: '#3B82F6', strokeWidth: 2, r: 4, fill: '#1E1E1E' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    name="Продажи"
                    stroke="#8B5CF6"
                    fillOpacity={1}
                    fill="url(#colorSales)"
                    strokeWidth={2}
                    dot={{ stroke: '#8B5CF6', strokeWidth: 2, r: 3, fill: '#1E1E1E' }}
                    activeDot={{ stroke: '#8B5CF6', strokeWidth: 2, r: 4, fill: '#1E1E1E' }}
                  />
                </>
              ) : (
                <>
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    name="Расходы"
                    stroke="#67E6FF"
                    fillOpacity={1}
                    fill="url(#colorExpenses)"
                    strokeWidth={2}
                    dot={{ stroke: '#67E6FF', strokeWidth: 2, r: 3, fill: '#1E1E1E' }}
                    activeDot={{ stroke: '#67E6FF', strokeWidth: 2, r: 4, fill: '#1E1E1E' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="other1"
                    name="Реклама"
                    stroke="#F59E0B"
                    fillOpacity={1}
                    fill="url(#colorOther1)"
                    strokeWidth={2}
                    dot={{ stroke: '#F59E0B', strokeWidth: 2, r: 3, fill: '#1E1E1E' }}
                    activeDot={{ stroke: '#F59E0B', strokeWidth: 2, r: 4, fill: '#1E1E1E' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="other2"
                    name="Комиссии"
                    stroke="#EC4899"
                    fillOpacity={1}
                    fill="url(#colorOther2)"
                    strokeWidth={2}
                    dot={{ stroke: '#EC4899', strokeWidth: 2, r: 3, fill: '#1E1E1E' }}
                    activeDot={{ stroke: '#EC4899', strokeWidth: 2, r: 4, fill: '#1E1E1E' }}
                  />
                </>
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        {/* Legend */}
        <div className="flex items-center gap-8 mt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#00FF84]"></div>
            <span className="text-white text-sm">Выручка</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3B82F6]"></div>
            <span className="text-white text-sm">Прибыль</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
            <span className="text-white text-sm">Продажи</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#67E6FF]"></div>
            <span className="text-white text-sm">Расходы</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
            <span className="text-white text-sm">Реклама</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#EC4899]"></div>
            <span className="text-white text-sm">Комиссии</span>
          </div>
        </div>
      </div>
    </div>
  );
}