import React from "react";

interface AbcInfoProps {
  title: string;      // Заголовок (например "Группа А")
  color: string;      // Цвет кружочка
  subtitle: string;   // Подзаголовок (например "Выручка")
  text1: string;      // Подпись для первой строки (например "53 257.42₽")
  text2: string;      // Подпись для второй строки (например "21 шт")
  value1: string;     // Значение справа для первой строки (например "80%")
  value2: string;     // Значение справа для второй строки (например "80%")
}

export const AbcInfo: React.FC<AbcInfoProps> = ({
  title,
  color,
  subtitle,
  text1,
  text2,
  value1,
  value2,
}) => {
  return (
    <div className="box-border flex flex-col items-start p-[15px] gap-[20px] w-[445px] h-[152px] bg-[#1E1E1E] border border-[#262626] rounded-[10px]">
      {/* Заголовок */}
      <div className="flex flex-row items-center justify-between w-full h-[20px] gap-[10px]">
        <h3 className="font-inter font-semibold text-[20px] leading-[20px] tracking-[-0.03em] text-white flex-grow">
          {title}
        </h3>
        <div
          className="w-[10px] h-[10px] rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>

      {/* Подзаголовок + линии */}
      <div className="flex flex-col items-start pt-[5px] gap-[10px] w-full border-t border-[#262626]">
        <span className="font-inter font-medium text-[14px] leading-[15px] tracking-[-0.03em] text-white/30">
          {subtitle}
        </span>

        {/* Данные */}
        <div className="flex flex-col gap-[2px] w-full">
          {/* Первая строка */}
          <div className="flex flex-row items-center justify-between w-full h-[25px] gap-[10px]">
            <span className="font-inter font-normal text-[16px] leading-[18px] tracking-[-0.03em] text-white flex-grow">
              {text1}
            </span>
            <div className="flex justify-center items-center px-[5px] h-[25px] bg-[#292929] rounded-[5px]">
              <span className="font-inter font-medium text-[14px] leading-[15px] tracking-[-0.03em] text-white">
                {value1}
              </span>
            </div>
          </div>

          {/* Вторая строка */}
          <div className="flex flex-row items-center justify-between w-full h-[25px] gap-[10px]">
            <span className="font-inter font-normal text-[16px] leading-[18px] tracking-[-0.03em] text-white flex-grow">
              {text2}
            </span>
            <div className="flex justify-center items-center px-[5px] h-[25px] bg-[#292929] rounded-[5px]">
              <span className="font-inter font-medium text-[14px] leading-[15px] tracking-[-0.03em] text-white">
                {value2}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
