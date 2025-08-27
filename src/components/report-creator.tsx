import React from 'react';
import { Icon } from '@iconify/react';

export const ReportCreator: React.FC = () => {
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
            <div className="flex w-[300px] p-[8px] pl-[15px] items-center gap-[10px] rounded-[8px] border border-[#262626] bg-[#1E1E1E]">
              <span className="text-gray-400 flex-grow">дд.мм.гггг — дд.мм.гггг</span>
              <Icon icon="lucide:calendar" className="text-white" />
              <Icon icon="lucide:chevron-down" className="text-white" />
            </div>
          </div>
          
          {/* Query History */}
          <div 
            className="flex h-[740px] p-[15px] flex-col items-start gap-[15px] self-stretch rounded-[15px] border border-[#262626] bg-[#171717]"
          >
            <span className="text-[18px] font-medium text-white">История запросов</span>
            
            {/* Query History Chart */}
            <div className="flex flex-col items-start flex-1 self-stretch">
              {/* Header */}
              <div className="flex items-center gap-[1px] self-stretch">
                {/* Column Headings */}
                <div className="flex h-[60px] max-w-[352px] p-[15px] justify-between items-center flex-1 rounded-tl-[10px] bg-[#111]">
                  <span className="text-white">Дата запроса</span>
                  <Icon icon="lucide:arrow-up-down" className="text-white" />
                </div>
                <div className="flex h-[60px] max-w-[352px] p-[15px] justify-between items-center flex-1 bg-[#111]">
                  <span className="text-white">Период запроса</span>
                  <Icon icon="lucide:arrow-up-down" className="text-white" />
                </div>
                <div className="flex h-[60px] max-w-[352px] p-[15px] justify-between items-center flex-1 rounded-tr-[10px] bg-[#111]">
                  <span className="text-white">Отчет</span>
                </div>
              </div>
              
              {/* Empty State */}
              <div className="flex items-center justify-center w-full h-[600px]">
                <span className="text-[24px] text-gray-500">Пока нет запросов</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Content */}
        <div className="flex h-[825px] flex-col justify-center items-start gap-[15px]">
          {/* Top Block - Promo */}
          <div 
            className="flex w-[459px] p-[15px] flex-col justify-between items-start gap-[15px] flex-1 rounded-[10px] border border-[#262626] bg-[#67E6FF]"
            style={{ background: 'linear-gradient(180deg, #67E6FF 0%, #0FC9FF 100%)' }}
          >
            <div className="flex flex-col gap-[5px]">
              <h2 className="text-[24px] font-medium text-black">Впереди много интересного!</h2>
              <p className="text-black">Хотите узнавать о новых возможностях первыми?</p>
              <p className="text-black">Присоединяйтесь к тестированию новых функций MetrixSense!</p>
              <p className="text-black mt-[10px]">
                Мы постоянно работаем над улучшением нашего сервиса. 
                Новые функции, интеграции, более глубокий анализ – все 
                это уже в разработке!
              </p>
            </div>
            
            <button className="w-full p-[10px] rounded-[8px] bg-white text-black font-medium hover:bg-gray-100">
              Хочу участвовать
            </button>
            
            <div className="self-end w-[250px] h-[250px] bg-contain bg-no-repeat bg-right-bottom"
               style={{ 
                 backgroundImage: `url("data:image/svg+xml,%3Csvg width='220' height='220' viewBox='0 0 220 220' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M110 0L220 110L110 220L0 110L110 0Z' fill='%23FFFFFF' fill-opacity='0.3'/%3E%3C/svg%3E")` 
               }}>
            </div>
          </div>
          
          {/* Bottom Block - Questions */}
          <div 
            className="flex w-[459px] p-[15px] flex-col justify-end items-start gap-[49px] flex-1 rounded-[10px] border border-[#262626] bg-[#67E6FF]"
          >
            <h2 className="text-[24px] font-medium text-black">Возникли вопросы?</h2>
            
            <div className="flex flex-col gap-[15px] w-full">
              <div className="flex items-center gap-[10px] p-[10px] hover:bg-[#55d2ea] rounded-[8px] cursor-pointer">
                <Icon icon="lucide:book-open" className="text-[22px] text-black" />
                <span className="text-black font-medium">База знаний</span>
              </div>
              
              <div className="flex items-center gap-[10px] p-[10px] hover:bg-[#55d2ea] rounded-[8px] cursor-pointer">
                <Icon icon="lucide:help-circle" className="text-[22px] text-black" />
                <span className="text-black font-medium">Помощь</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCreator;