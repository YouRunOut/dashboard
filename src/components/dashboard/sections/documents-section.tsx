import React from "react";
import { DocumentButton } from "../../common/doc-button";
// import { InterestingThingsCard } from "../../common/interesting-things-card";
import { FeedbackCard } from "../../common/feedback-card";

export function DocumentsSection() {
  const documents = [
    { id: 1, name: "Название документа", link: "фыв" },
    { id: 2, name: "Название документа", link: "фыв" },
    { id: 3, name: "Название документа", link: "фыв" },
    { id: 4, name: "Название документа", link: "фыв" },
    { id: 5, name: "Название документа", link: "фыв" },
    { id: 6, name: "Название документа", link: "фыв" },
  ];

  return (
    <div
      className="absolute top-[20px] w-[1564px] h-[915px] flex flex-col gap-[15px]"
    >
      {/* Заголовок */}
      <div className="flex items-center px-[15px] h-[60px] w-full">
        <h1 className="text-white text-[42px] font-medium leading-[40px] tracking-[-0.05em]">
          Документы
        </h1>
      </div>

      {/* Основной контент */}
      <div className="flex gap-[15px] w-[1564px] h-[840px]">
        {/* Левая колонка */}
        <div className="flex flex-wrap gap-[15px] w-[1090px] content-start">
          {documents.map((documents) => (
            <DocumentButton
              key={documents.id}
              title={documents.name}
              link={documents.link} // undefined → disabled
            />
          ))}
        </div>

        {/* Правая колонка */}
        <div className="flex flex-col gap-[15px] w-[459px] h-[840px]">
          {/* Первая карточка */}
          {/* <InterestingThingsCard /> */}

          {/* Вторая карточка */}
          <FeedbackCard />
        </div>
      </div>
    </div>
  );
}