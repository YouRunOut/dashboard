import React from 'react';
import { Icon } from '@iconify/react';
import { DateRangePicker } from "../../common/date-range-picker";
import { ColumnHeader } from "../../common/column-header";
import { ReportItem } from "../../common/report-item";
import { CustomSpinner } from "../../common/custom-spinner";
import { useState, useEffect } from "react";

export const ReportCreator: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [reports, setReports] = useState<Array<{
    requestDate: string;
    requestPeriod: string;
    id: string;
  }>>([]);

  // Function to handle date range selection and report generation
  const handleDateRangeChange = (range: { start: Date | null; end: Date | null }) => {
    if (!range.start || !range.end) return;
    
    // Format dates for display
    const formatDate = (date: Date) => {
      return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    };
    
    // Show loading state
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const today = new Date();
      const formattedToday = formatDate(today);
      const formattedStart = formatDate(range.start);
      const formattedEnd = formatDate(range.end);
      
      // Create new report entry
      const newReport = {
        id: Date.now().toString(),
        requestDate: formattedToday,
        requestPeriod: `${formattedStart} — ${formattedEnd}`,
      };
      
      // Add to reports
      setReports(prevReports => [newReport, ...prevReports]);
      setIsLoading(false);
    }, 1500);
  };

  // Handle download
  const handleDownload = (reportId: string) => {
    console.log("Downloading report:", reportId);
    alert(`Downloading report ${reportId}`);
  };

  return (
    <div className="report-creator" style={{ background: 'transparent' }}>
      {/* Header */}
      <div 
        className="flex px-0 py-[10px] pl-[15px] items-center self-stretch"
      >
        <h1 className="text-[32px] font-medium text-white">Сформировать отчет</h1>
      </div>
      
      {/* Content */}
      <div className="flex items-center gap-[15px] self-stretch">
        {/* Left Content */}
        <div className="flex w-[1090px] flex-col items-start gap-[15px]">
          {/* Create for the period */}
          <div 
            className="flex h-[70px] p-[15px] justify-between items-center self-stretch rounded-[15px] border border-[#262626] bg-[#171717]"
          >
            <span className="text-[18px] font-medium text-white">Создать за период</span>
            
            {/* Replace static div with interactive DateRangePicker */}
            <DateRangePicker 
              onChange={handleDateRangeChange}
              placeholder="дд.мм.гггг — дд.мм.гггг"
            />
          </div>
          
          {/* Query History */}
          <div 
            className="flex h-[740px] p-[15px] flex-col items-start gap-[15px] self-stretch rounded-[15px] border border-[#262626] bg-[#171717]"
          >
            <span className="text-[18px] font-medium text-white">История запросов</span>
            
            {/* Query History Chart */}
            <div className="flex flex-col items-start flex-1 self-stretch w-[1060px]">
              {/* Header */}
              <div className="flex items-center gap-[1px] self-stretch">
                {/* Column Headings */}
                <ColumnHeader
                  title="Дата запроса"
                  sortable
                  rounded="left"
                  onSortChange={() => console.log("Сортировка Дата")}
                />
                <ColumnHeader
                  title="Период запроса"
                  sortable
                  onSortChange={() => console.log("Сортировка Период")}
                />
                <ColumnHeader
                  title="Отчет"
                  align="right"
                  rounded="right"
                />
              </div>
              
              {/* Content Area - Modified to handle loading, empty or items */}
              <div className="w-full overflow-y-auto overflow-x-hidden" style={{ height: '600px' }}>
                {isLoading ? (
                  <div className="flex items-center justify-center w-full h-full">
                    <CustomSpinner />
                  </div>
                ) : reports.length === 0 ? (
                  <div className="flex items-center justify-center w-full h-full">
                    <span className="text-[24px] text-gray-500">Пока нет запросов</span>
                  </div>
                ) : (
                  <div className="flex flex-col w-full">
                    {reports.map(report => (
                      <ReportItem
                        key={report.id}
                        requestDate={report.requestDate}
                        requestPeriod={report.requestPeriod}
                        onDownload={() => handleDownload(report.id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Content */}
        <div className="flex h-[825px] justify-center items-start gap-[15px]">
          {/* Bottom Block - Questions */}
          <div 
            className="flex w-[459px] max-w-[459px] h-[405px] p-[15px] flex-col justify-end items-start gap-[49px] flex-1 rounded-[10px] border border-[#262626] bg-[#67E6FF] relative isolation-isolate"
          >
            {/* Help section */}
            <div className="flex flex-col items-start gap-[10px] w-[226px]">
              <h2 className="text-[25px] font-medium text-black leading-[100%] tracking-[-0.05em] w-full">Возникли вопросы?</h2>
              
              {/* Links */}
              <div className="flex flex-col items-start w-full">
                <div className="flex items-center gap-[5px] py-[8px] pb-[10px] w-full h-[40px] hover:bg-[#55d2ea] rounded-[8px] cursor-pointer">
                  <Icon icon="lucide:book-open" className="text-[24px] text-[#262626]" />
                  <span className="text-[#262626] font-medium text-[14px] leading-[110%] tracking-[-0.03em]">База знаний</span>
                </div>
                
                <div className="flex items-center gap-[5px] py-[8px] pb-[10px] w-full h-[40px] hover:bg-[#55d2ea] rounded-[8px] cursor-pointer">
                  <Icon icon="lucide:help-circle" className="text-[24px] text-black" />
                  <span className="text-black font-medium text-[14px] leading-[110%] tracking-[-0.03em]">Помощь</span>
                </div>
              </div>
            </div>
            
            {/* Fixed SVG visibility issues */}
            <svg 
              width="347" 
              height="277" 
              viewBox="0 0 415 414" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="absolute right-0 bottom-0 z-[1] pointer-events-none"
              style={{ 
                background: "radial-gradient(65.87% 71.72% at 65.8% 28.7%, #525DD2 0%, rgba(82, 93, 210, 0.206046) 48.17%, rgba(82, 93, 210, 0) 85.1%)"
              }}
            >
              <path d="M0.566388 412.45L0.566406 -1.81155e-05L0.998047 -1.80966e-05L0.998029 412.45L0.566388 412.45ZM414.525 69.1035L414.525 137.594L415 137.594L415 138.025L414.525 138.025L414.525 206.514L415 206.514L415 206.945L414.525 206.945L414.525 275.437L415 275.438L415 275.869L414.525 275.869L414.525 344.357L415 344.357L415 344.789L414.525 344.789L414.525 412.45L414.094 412.45L414.094 344.789L345.604 344.789L345.603 412.45L345.172 412.45L345.172 344.789L276.682 344.789L276.682 412.45L276.25 412.45L276.25 344.789L207.76 344.789L207.76 412.45L207.328 412.45L207.328 344.789L138.842 344.789L138.842 412.45L138.41 412.45L138.41 344.789L69.9199 344.789L69.9199 412.45L69.4883 412.45L69.4883 344.789L2.98143 344.789L2.98143 344.357L69.4883 344.357L69.4883 275.869L2.98143 275.869L2.98143 275.437L69.4883 275.437L69.4883 206.945L2.98144 206.945L2.98144 206.514L69.4883 206.514L69.4883 138.025L2.98144 138.025L2.98144 137.594L69.4883 137.594L69.4883 69.1035L2.98144 69.1035L2.98144 68.6719L69.4883 68.6719L69.4883 -1.51028e-05L69.9199 -1.50839e-05L69.9199 68.6719L138.41 68.6719L138.41 -1.20901e-05L138.842 -1.20713e-05L138.842 68.6719L207.328 68.6719L207.328 -9.07762e-06L207.76 -9.05876e-06L207.76 68.6719L276.25 68.6719L276.25 -6.06495e-06L276.682 -6.04608e-06L276.682 68.6719L345.172 68.6719L345.172 -3.05228e-06L345.604 -3.03341e-06L345.604 68.6719L414.094 68.6719L414.094 -3.96098e-08L414.525 -2.07458e-08L414.525 68.6719L415 68.6719L415 69.1035L414.525 69.1035ZM2.98143 413.711L2.98143 413.279L415 413.279L415 413.711L2.98143 413.711ZM69.9199 69.1035L69.9199 137.594L138.41 137.594L138.41 69.1035L69.9199 69.1035ZM69.9199 138.025L69.9199 206.514L138.41 206.514L138.41 138.025L69.9199 138.025ZM69.9199 206.945L69.9199 275.437L138.41 275.437L138.41 206.945L69.9199 206.945ZM69.9199 275.869L69.9199 344.357L138.41 344.357L138.41 275.869L69.9199 275.869ZM138.842 69.1035L138.842 137.594L207.328 137.594L207.328 69.1035L138.842 69.1035ZM138.842 138.025L138.842 206.514L207.328 206.514L207.328 138.025L138.842 138.025ZM138.842 206.945L138.842 275.437L207.328 275.437L207.328 206.945L138.842 206.945ZM138.842 275.869L138.842 344.357L207.328 344.357L207.328 275.869L138.842 275.869ZM207.76 69.1035L207.76 137.594L276.25 137.594L276.25 69.1035L207.76 69.1035ZM207.76 138.025L207.76 206.514L276.25 206.514L276.25 138.025L207.76 138.025ZM207.76 206.945L207.76 275.437L276.25 275.437L276.25 206.945L207.76 206.945ZM207.76 275.869L207.76 344.357L276.25 344.357L276.25 275.869L207.76 275.869ZM276.682 69.1035L276.682 137.594L345.172 137.594L345.172 69.1035L276.682 69.1035ZM276.682 138.025L276.682 206.514L345.172 206.514L345.172 138.025L276.682 138.025ZM276.682 206.945L276.682 275.437L345.172 275.437L345.172 206.945L276.682 206.945ZM276.682 275.869L276.682 344.357L345.172 344.357L345.172 275.869L276.682 275.869ZM414.094 69.1035L345.604 69.1035L345.604 137.594L414.094 137.594L414.094 69.1035ZM414.094 138.025L345.604 138.025L345.604 206.514L414.094 206.514L414.094 138.025ZM414.094 206.945L345.604 206.945L345.604 275.437L414.094 275.437L414.094 206.945ZM414.094 275.869L345.604 275.869L345.604 344.357L414.094 344.357L414.094 275.869Z" fill="#525DD2" fillOpacity="0.6"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCreator;