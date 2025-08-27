import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

import GridImg from "../../../imgs/common/info_grid.png";
import OzonImg from "../../../imgs/common/ozon.png";
// import WBImg from "../../../imgs/common/wb.png";

interface MarketplaceOptionProps {
  name: string;
  abbreviation: string;
  bgColorClass: string;
  isSelected: boolean;
  onClick: () => void;
}

function MarketplaceOption({ name, abbreviation, bgColorClass, isSelected, onClick }: MarketplaceOptionProps) {
  return (
    <div 
      className={`flex items-center pr-[20px] gap-[15px] w-[250px] bg-[#292929] h-[55px] rounded-[10px] cursor-pointer ${isSelected ? "ring-2 ring-[#2DFF93]" : ""}`}
      onClick={onClick}
    >
      <img src={OzonImg} alt="Ozon" className="w-[55px] h-[55px] wobject-contain" />
      {/* <div className={`w-[55px] h-[55px] rounded-[10px] ${bgColorClass} flex items-center justify-center`}>
        <span className="text-white font-bold">{abbreviation}</span>
      </div> */}
      <span className="text-[16px] font-medium leading-[100%] tracking-[-0.03em] text-white">{name}</span>
    </div>
  );
}

export function ProfileSettings() {
  const [activeTab, setActiveTab] = useState("stores");
  const [selectedMarketplace, setSelectedMarketplace] = useState<string | null>("ozon");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col justify-between items-start p-0 gap-[15px] w-full h-full relative"
    >
      {/* Header with title and tabs */}
      <div className="flex h-[76px] py-[10px] pr-0 pl-[15px] justify-between items-center self-stretch">

        <h1 className="text-white font-sans text-[42px] not-italic font-medium leading-[95%] tracking-[-2.1px]">
          Настройки профиля
        </h1>

        
        <div className="flex flex-row items-center w-[620px] h-[56px]">
          <div 
            className="flex justify-center items-center py-5 px-[30px] gap-[10px] w-[207.33px] h-[56px] bg-[#2DFF93] border border-[#262626] rounded-l-[10px] cursor-pointer"
            onClick={() => setActiveTab("stores")}
          >
            <span className="text-[16px] font-medium leading-[100%] text-center tracking-[-0.03em] text-[#111111]">
              Мои магазины
            </span>
          </div>
          <div 
            className="flex justify-center items-center py-5 px-[30px] gap-[10px] w-[207.33px] h-[56px] bg-[#171717] border border-[#262626] cursor-pointer"
            onClick={() => setActiveTab("account")}
          >
            <span className="text-[16px] font-medium leading-[100%] text-center tracking-[-0.03em] text-white">
              Данные аккаунта
            </span>
          </div>
          <div 
            className="flex justify-center items-center py-5 px-[30px] gap-[10px] w-[207.33px] h-[56px] bg-[#171717] border border-[#262626] rounded-r-[10px] cursor-pointer"
            onClick={() => setActiveTab("notifications")}
          >
            <span className="text-[16px] font-medium leading-[100%] text-center tracking-[-0.03em] text-[#262626]">
              Уведомления
            </span>
          </div>
        </div>
      </div>
      
      {/* Middle layout */}
      <div className="flex flex-row items-start p-0 gap-[15px] w-full">
        {/* Main content area */}
        <div className="flex flex-col items-start p-[15px] gap-[30px] w-[1090px] bg-[#171717] border border-[#262626] rounded-[10px]">
          {/* Marketplace selection */}
          <div className="flex flex-col items-start p-0 gap-[20px] w-full">
            <h2 className="text-[20px] font-semibold leading-[100%] tracking-[-0.03em] text-white w-full">
              1. Выберите маркетплейс
            </h2>
            
            <div className="flex flex-row items-center p-0 gap-[12px] w-full">
              <MarketplaceOption
                name="Ozon"
                abbreviation="OZON"
                bgColorClass="bg-gradient-to-r from-blue-600 to-blue-800"
                isSelected={selectedMarketplace === "ozon"}
                onClick={() => setSelectedMarketplace("ozon")}
              />
              
              {/* <MarketplaceOption
                name="Wildberries"
                abbreviation="WB"
                bgColorClass="bg-gradient-to-r from-purple-600 to-purple-800"
                isSelected={selectedMarketplace === "wildberries"}
                onClick={() => setSelectedMarketplace("wildberries")}
              /> */}
            </div>
          </div>
          
          {/* Store data form */}
          <div className="flex flex-col items-start p-0 gap-[15px] w-full">
            <h2 className="text-[20px] font-semibold leading-[100%] tracking-[-0.03em] text-white w-full">
              2. Заполните данные вашего магазина
            </h2>
            
            {/* Brand name input */}
            <div className="flex flex-col items-start p-0 gap-[5px] w-full">
              <div className="flex flex-row justify-end items-center p-0 gap-[2px] w-[120px] h-[17px]">
                <span className="text-[14px] font-normal leading-[120%] text-right text-white/30">
                  Название бренда
                </span>
              </div>
              <div className="w-full h-[48px] border border-[#262626] rounded-[8px] flex items-center">
                <Input
                  type="text"
                  placeholder="Введите название бренда"
                  className="w-full h-full"
                  classNames={{
                    base: "w-full",
                    inputWrapper: "bg-transparent border-0 h-full px-[15px]",
                    input: "text-[16px] font-normal leading-[110%] tracking-[-0.03em] text-white placeholder-white/30",
                  }}
                />
              </div>
            </div>
            
            {/* Ozon Seller section */}
            <div className="flex flex-col items-start p-0 gap-[5px] w-full">
              <h3 className="text-[16px] font-medium leading-[100%] tracking-[-0.03em] text-white w-full">
                Ozon Seller
              </h3>
              
              <div className="flex flex-row items-start p-0 gap-[15px] w-full">
                {/* Client ID */}
                <div className="flex flex-col items-start p-0 gap-[5px] w-1/2">
                  <div className="flex flex-row justify-end items-center p-0 gap-[2px] w-[56px] h-[17px]">
                    <span className="text-[14px] font-normal leading-[120%] text-right text-white/30">
                      Client ID
                    </span>
                  </div>
                  <div className="w-full h-[50px] border border-[#262626] rounded-[8px] flex items-center">
                    <Input
                      type="text"
                      placeholder="Введите Client ID"
                      className="w-full h-full"
                      classNames={{
                        base: "w-full",
                        inputWrapper: "bg-transparent border-0 h-full px-[15px]",
                        input: "text-[16px] font-normal leading-[110%] tracking-[-0.03em] text-white placeholder-white/30",
                      }}
                    />
                  </div>
                </div>
                
                {/* API Key */}
                <div className="flex flex-col items-start p-0 gap-[5px] w-1/2">
                  <div className="flex flex-row justify-end items-center p-0 gap-[2px] w-[56px] h-[17px]">
                    <span className="text-[14px] font-normal leading-[120%] text-right text-white/30">
                      API key
                    </span>
                  </div>
                  <div className="w-full h-[50px] border border-[#262626] rounded-[8px] flex items-center">
                    <Input
                      type="password"
                      placeholder="Введите API key"
                      className="w-full h-full"
                      classNames={{
                        base: "w-full",
                        inputWrapper: "bg-transparent border-0 h-full px-[15px]",
                        input: "text-[16px] font-normal leading-[110%] tracking-[-0.03em] text-white placeholder-white/30",
                      }}
                      endContent={
                        <Icon icon="lucide:eye-off" className="text-[20px] text-white/30" />
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Ozon Performance section */}
            <div className="flex flex-col items-start p-0 gap-[5px] w-full">
              <h3 className="text-[16px] font-medium leading-[100%] tracking-[-0.03em] text-white w-full">
                Ozon Performance
              </h3>
              
              <div className="flex flex-row items-start p-0 gap-[15px] w-full">
                {/* Client ID */}
                <div className="flex flex-col items-start p-0 gap-[5px] w-1/2">
                  <div className="flex flex-row justify-end items-center p-0 gap-[2px] w-[56px] h-[17px]">
                    <span className="text-[14px] font-normal leading-[120%] text-right text-white/30">
                      Client ID
                    </span>
                  </div>
                  <div className="w-full h-[50px] border border-[#262626] rounded-[8px] flex items-center">
                    <Input
                      type="text"
                      placeholder="Введите Client ID"
                      className="w-full h-full"
                      classNames={{
                        base: "w-full",
                        inputWrapper: "bg-transparent border-0 h-full px-[15px]",
                        input: "text-[16px] font-normal leading-[110%] tracking-[-0.03em] text-white placeholder-white/30",
                      }}
                    />
                  </div>
                </div>
                
                {/* Client Secret */}
                <div className="flex flex-col items-start p-0 gap-[5px] w-1/2">
                  <div className="flex flex-row justify-end items-center p-0 gap-[2px] w-[86px] h-[17px]">
                    <span className="text-[14px] font-normal leading-[120%] text-right text-white/30">
                      Client Secret
                    </span>
                  </div>
                  <div className="w-full h-[50px] border border-[#262626] rounded-[8px] flex items-center">
                    <Input
                      type="password"
                      placeholder="Введите Client Secret"
                      className="w-full h-full"
                      classNames={{
                        base: "w-full",
                        inputWrapper: "bg-transparent border-0 h-full px-[15px]",
                        input: "text-[16px] font-normal leading-[110%] tracking-[-0.03em] text-white placeholder-white/30",
                      }}
                      endContent={
                        <Icon icon="lucide:eye-off" className="text-[20px] text-white/30" />
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Logo upload section */}
            <div className="flex flex-row items-start p-0 gap-[10px] w-[247px] h-[100px]">
              <div className="flex flex-row items-center p-[38px] gap-[10px] w-[100px] h-[100px] bg-[#1E1E1E] rounded-[10px] cursor-pointer">
                <Icon icon="lucide:plus-circle" className="text-[24px] text-[#2DFF93]" />
              </div>
              
              <div className="flex flex-col items-start p-0 gap-[7px] w-[137px] h-[69px]">
                <span className="text-[16px] font-normal leading-[110%] tracking-[-0.03em] text-white">
                  Добавьте логотип бренда
                </span>
                <span className="text-[12px] font-normal leading-[110%] tracking-[-0.03em] text-white/30">
                  Рекомендуемый размер 100x100 px
                </span>
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="flex flex-row items-start p-0 gap-[10px] w-[444px] h-[45px] mt-4">
              <Button
                className="flex justify-center items-center py-[15px] px-[10px] gap-[10px] w-[217px] h-[45px] bg-[#2DFF93] opacity-30 rounded-[5px]"
                disabled
              >
                <span className="text-[14px] font-medium leading-[110%] tracking-[-0.03em] text-[#111111]">Сохранить</span>
              </Button>
              
              <Button
                className="flex justify-center items-center py-[15px] px-[50px] w-[217px] h-[45px] border border-[#2DFF93] rounded-[5px] bg-transparent"
              >
                <span className="text-[14px] font-medium leading-[110%] text-center tracking-[-0.03em] text-[#2DFF93]">Отмена</span>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Help panel */}
        <div className="flex flex-col justify-between items-start p-[15px] gap-[49px] isolate w-[459px] h-[824px] bg-[#67E6FF] border border-[#262626] rounded-[15px] relative">
          {/* API key information */}
          <div className="flex flex-col items-start p-0 gap-[10px] w-[415px]">
            <h2 className="text-[25px] font-medium leading-[100%] tracking-[-0.05em] text-[#111111] w-full">
              Что такое API key?
            </h2>
            <p className="text-[14px] font-normal leading-[120%] text-[#111111] w-full">
              Уникальный идентификатор, позволяющий нашему сервису безопасно получать данные о ваших продажах и финансах с маркетплейсов.
            </p>
            
            <div className="flex flex-col items-start p-0 gap-[15px] w-full mt-4">
              <div className="flex flex-col items-start p-0 gap-[5px]">
                <h3 className="text-[14px] font-semibold leading-[110%] tracking-[-0.03em] text-[#111111]">
                  Где взять
                </h3>
                <p className="text-[14px] font-normal leading-[120%] text-[#111111]">
                  Получите свой API Key в личном кабинете вашего аккаунта продавца.
                </p>
                <a href="#" className="text-[14px] font-normal leading-[120%] text-[#111111] underline">
                  Инструкция для Wildberries
                </a>
                <a href="#" className="text-[14px] font-normal leading-[120%] text-[#111111] underline">
                  Инструкция для Ozon
                </a>
              </div>
              
              <div className="flex flex-col items-start p-0 gap-[5px]">
                <h3 className="text-[14px] font-semibold leading-[110%] tracking-[-0.03em] text-[#111111]">
                  Как это работает
                </h3>
                <p className="text-[14px] font-normal leading-[120%] text-[#111111]">
                  API Key позволяет сервису видеть только данные, необходимые для аналитики продаж и финансов. Мы используем безопасное шифрование для защиты вашего API Key.
                </p>
              </div>
              
              <div className="flex flex-col items-start p-0 gap-[5px]">
                <h3 className="text-[14px] font-semibold leading-[110%] tracking-[-0.03em] text-[#111111]">
                  Важно
                </h3>
                <p className="text-[14px] font-normal leading-[120%] text-[#111111]">
                  Храните ваш API Key в секрете. Не передавайте его третьим лицам.
                </p>
              </div>
            </div>
          </div>
          
          {/* Help section */}
          <div className="flex flex-col items-start gap-[10px] w-[226px]">
            <h2 className="text-[25px] font-medium leading-[100%] tracking-[-0.05em] text-[#111111] w-full">
              Возникли вопросы?
            </h2>
            
            <div className="flex flex-col items-start w-full">
              <div className="flex items-center gap-[5px] py-[8px] pb-[10px] w-full h-[40px] hover:bg-[#55d2ea] rounded-[8px] cursor-pointer">
                <Icon icon="lucide:book-open" className="text-[24px] text-[#111111]" />
                <span className="text-[14px] font-medium leading-[110%] tracking-[-0.03em] text-[#111111]">База знаний</span>
              </div>
              
              <div className="flex items-center gap-[5px] py-[8px] pb-[10px] w-full h-[40px] hover:bg-[#55d2ea] rounded-[8px] cursor-pointer">
                <Icon icon="lucide:help-circle" className="text-[24px] text-[#111111]" />
                <span className="text-[14px] font-medium leading-[110%] tracking-[-0.03em] text-[#111111]">Помощь</span>
              </div>
            </div>
          </div>
          
          {/* Background grid */}
          <img src={GridImg} alt="GridImg" className="object-contain absolute right-0 bottom-0" />
          {/* <svg 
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
          </svg> */}
        </div>
      </div>
      
      {/* Bottom layout - status bar */}
      <div className="flex w-[1090px] p-[15px] justify-between items-center bg-[#111111] mt-auto h-[75px]">
        <Button
          className="flex justify-center items-center py-[15px] px-[10px] gap-[10px] w-[286px] h-[45px] bg-[#2DFF93] opacity-30 rounded-[5px]"
          disabled
        >
          <span className="text-[14px] font-medium leading-[110%] tracking-[-0.03em] text-[#111111]">
            Добавить новый магазин
          </span>
        </Button>
        
        <span className="text-[14px] font-medium leading-[110%] tracking-[-0.03em] text-white/30">
          Подключено 0 из 1
        </span>
      </div>
    </motion.div>
  );
}