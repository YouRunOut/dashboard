import React from "react";

import ChatImg from "../../../imgs/help-center/Chat.png";
import MailImg from "../../../imgs/help-center/Mail.png";
import FeedbackImg from "../../../imgs/common/feedback_horizontal.png";


export function HelpCenter() {
  return (
    <div className="flex flex-col items-start gap-[15px] w-[1564px] h-[304px]">
      {/* Заголовок */}
      <div className="flex flex-row items-center px-[15px] py-[10px] w-full h-[60px]">
        <h1 className="text-[42px] font-medium text-white leading-[40px] tracking-[-0.05em]">
          Свяжитесь с нами
        </h1>
      </div>

      {/* Контент */}
      <div className="flex flex-row items-center gap-[15px] w-full h-[229px]">
        
        {/* Карточка: Телеграм */}
        <button
          className="default-block-style !w-[301px] !h-[229px] justify-between transition-colors duration-200 bg-[#111] text-left hover:bg-[#1E1E1E] disabled:bg-[#171717]/30 cursor-pointer disabled:cursor-not-allowed"
        >
          <span className="text-white text-[20px] font-semibold leading-[20px] tracking-[-0.03em]">
            Написать в телеграм
          </span>
          <img src={ChatImg} alt="Chat" className="w-[130px] h-[100px] object-contain" />
        </button>

        {/* Карточка: Email */}
        <button
          className="default-block-style !w-[301px] !h-[229px] justify-between transition-colors duration-200 bg-[#111] text-left hover:bg-[#1E1E1E] disabled:bg-[#171717]/30 cursor-pointer disabled:cursor-not-allowed"
        >
          <span className="text-white text-[20px] font-semibold leading-[20px] tracking-[-0.03em]">
            Написать на почту
          </span>
          <img src={MailImg} alt="Mail" className="w-[130px] h-[100px] object-contain" />
        </button>


        {/* Карточка: Feedback */}
        <div className="relative box-border flex flex-col items-start p-[15px] gap-[30px] w-[932px] h-[229px] border border-[#262626] rounded-[10px] bg-[linear-gradient(45deg,#2DFF93_26%,#67E6FF_94.46%)] overflow-hidden">
          {/* Иконка аналитики */}
          <img src={FeedbackImg} alt="Feedback" className="object-contain absolute right-0 bottom-0 w-[459px]" />
          {/* <div
            className="absolute right-0 bottom-0 w-[459px] h-[229px] bg-no-repeat bg-cover"
            style={{ backgroundImage: "url(chart, grid horizontal.png)" }}
          /> */}
          {/* Описание */}
          <div className="flex flex-col items-start gap-[10px] z-[1] w-[415px] h-[124px]">
            <h3 className="text-[25px] font-medium text-[#111] leading-[25px] tracking-[-0.05em]">
              Расскажите о своем опыте
            </h3>
            <div className="flex flex-col gap-[5px]">
              <p className="text-[#111] font-semibold text-[14px] leading-[110%] tracking-[-0.03em]">
                Это поможет нам развиваться и предложить вам лучший инструмент для аналитики.
              </p>
              <p className="text-[#111] text-[14px] font-normal leading-[120%]">
                Мы постоянно работаем над улучшением нашего сервиса. Пройдите небольшой опрос и поделитесь Вашим мнением.
              </p>
              <p className="text-[#111] text-[14px] font-semibold leading-[110%] tracking-[-0.03em] opacity-60">
                Время прохождения: 5 минут
              </p>
            </div>
          </div>

          {/* Кнопки */}
          <div className="flex flex-row gap-[10px] z-[2] w-[428px] h-[45px]">
            <button className="flex justify-center items-center px-[10px] py-[15px] gap-[10px] w-[209px] h-[45px] bg-[#5967FF] rounded-[5px]">
              <span className="text-white text-[14px] font-medium leading-[110%] tracking-[-0.03em]">Пройти опрос</span>
            </button>
            <button className="flex justify-center items-center px-[10px] py-[15px] gap-[10px] w-[209px] h-[45px] bg-white rounded-[5px]">
              <span className="text-[#111] text-[14px] font-medium leading-[110%] tracking-[-0.03em]">Оставить отзыв</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
