import React from "react";
import { Button } from "@heroui/react";

import FeedbackImg from "../../imgs/common/feedback.png";

export const FeedbackCard: React.FC = () => {
  return (
    <div
      className="relative flex flex-col gap-[20px] p-[15px] w-full h-[420px] border border-[#262626] rounded-[10px]"
      style={{
        background: "linear-gradient(180deg, #2DFF93 0%, #67E6FF 100%)",
      }}
    >
     
      {/* <div
        className="absolute top-[70px] left-0 w-full h-[335px] z-0"
        style={{
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          mixBlendMode: "luminosity",
        }}
      /> */}
      {/* Text */}
      <div className="text-[#111] flex flex-col gap-[10px] w-[415px] h-[141px] z-10 relative">
        <h2 className="text-[25px] font-semibold leading-[25px] tracking-[-0.05em]">
          Расскажите о своем опыте
        </h2>
        <p className="text-[14px] font-semibold leading-[18px]">
          Это поможет нам развиваться и предложить вам лучший инструмент для аналитики.
        </p>
        <p className="text-sm mb-4">
          Мы постоянно работаем над улучшением нашего сервиса. Пройдите небольшой опрос и поделитесь Вашим мнением.
          <p className="font-semibold opacity-60">Время прохождения: 5 минут</p>
        </p>
      </div>
      <div className="flex flex-row gap-[10px] z-[2] w-[428px] h-[45px]">
        <button className="flex justify-center items-center px-[10px] py-[15px] gap-[10px] w-[209px] h-[45px] bg-[#5967FF] rounded-[5px]">
          <span className="text-white text-[14px] font-medium leading-[110%] tracking-[-0.03em]">Пройти опрос</span>
        </button>
        <button className="flex justify-center items-center px-[10px] py-[15px] gap-[10px] w-[209px] h-[45px] bg-white rounded-[5px]">
          <span className="text-[#111] text-[14px] font-medium leading-[110%] tracking-[-0.03em]">Оставить отзыв</span>
        </button>
      </div>
       {/* Background Image */}
       <img src={FeedbackImg} alt="Feedback" className="object-contain absolute right-0 bottom-0 w-[459px]" />
    </div>
  );
};