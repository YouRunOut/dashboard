import React from "react";
import { Button } from "@heroui/react";

export const InterestingThingsCard: React.FC = () => {
  return (
    <div
      className="relative flex flex-col gap-[20px] p-[15px] w-full h-[405px] border border-[#262626] rounded-[10px]"
      style={{
        background: "linear-gradient(45deg, #2DFF93 26%, #67E6FF 94.46%)",
        isolation: "isolate",
      }}
    >
      {/* Background Image */}
      <div
        className="absolute top-[70px] left-0 w-full h-[335px] z-0"
        style={{
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          mixBlendMode: "luminosity",
        }}
      />
      {/* Text */}
      <div className="text-[#111] flex flex-col gap-[10px] w-[415px] h-[141px] z-10 relative">
        <h2 className="text-[25px] font-semibold leading-[25px] tracking-[-0.05em]">
          Впереди много интересного!
        </h2>
        <p className="text-[14px] font-semibold leading-[18px]">
          Хотите узнавать о новых возможностях первыми? Присоединяйтесь к тестированию новых функций MetrixSense!
        </p>
        <p className="text-sm mb-4">
          Мы постоянно работаем над улучшением нашего сервиса. Новые функции, интеграции, более глубокий анализ – все это уже в разработке!
          {/* <p className="font-semibold opacity-60">Время прохождения: 5 минут</p> */}
        </p>
      </div>
      <div className="flex w-[428px] items-start gap-[10px]">
       <Button className="bg-white text-black font-medium text-[14px] leading-[110%] tracking-[-0.03em] w-[244px] h-[45px] gap-[10px] rounded-[5px] px-[10px] py-[15px]">
          Хочу участвовать
       </Button>
      </div>
    </div>
  );
};