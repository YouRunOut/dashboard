import React from "react";
import { KnowledgeCard } from "../../common/knowledge-card";
// import { InterestingThingsCard } from "../../common/interesting-things-card";
import { FeedbackCard } from "../../common/feedback-card";


export function KnowledgeBase() {
 const knowledgeCards = [
  {
    image: "acc.png",
    title: "Как подключить аккаунт маркетплейса: пошаговая инструкция.",
    description: "Подробная инструкция о том, как подключить аккаунт Ozon, Wildberries, Яндекс Маркет и других маркетплейсов."
  },
  {
    image: "fv.png",
    title: "Первый взгляд на дашборд: что означают эти цифры?",
    description: "Объяснение основных метрик на дашборде: выручка, прибыль, количество заказов, средний чек, ROI и другие."
  },
  {
    image: "filter.png",
    title: "Настройка фильтров и сегментов: как анализировать данные по отдельным товарам или периодам",
    description: "Как использовать фильтры для более глубокого анализа."
  },
  {
    image: "analisys.png",
    title: "Анализ продаж по товарам",
    description: "Какие товары приносят больше всего прибыли, а какие стоит исключить из ассортимента"
  },
  {
    image: "count.png",
    title: "Учет расходов: какие затраты нужно учитывать при расчете прибыли",
    description: "Перечень основных расходов, связанных с продажами на маркетплейсе: себестоимость товара, логистика, упаковка, реклама, налоги и т.д."
  },
  {
    image: "profit.png",
    title: "Выручка, прибыль, маржа: разбираемся в основных финансовых показателях",
    description: "Простое объяснение терминов, почему они важны, как они влияют на бизнес."
  }
];


  return (
    <div
      className="absolute top-[20px] w-[1564px] h-[915px] flex flex-col gap-[15px]"
    >
      {/* Заголовок */}
      <div className="flex items-center px-[15px] h-[60px] w-full">
        <h1 className="text-white text-[42px] font-medium leading-[40px] tracking-[-0.05em]">
          База знаний
        </h1>
      </div>

      {/* Основной контент */}
      <div className="flex gap-[15px] w-[1564px] h-[840px]">
        {/* Левая колонка */}
        <div className="flex flex-wrap gap-[15px] w-[1090px] content-start">
          
          {knowledgeCards.map((knowledgeCards) => (
            <KnowledgeCard
              title={knowledgeCards.title}
              description={knowledgeCards.description}
              image={knowledgeCards.image}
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