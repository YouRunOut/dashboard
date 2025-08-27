import React from "react";
const images = import.meta.glob("../../imgs/knowledge/*", { eager: true, import: "default" }) as Record<string, string>;


interface KnowledgeCardProps {
  title: string;
  description: string;
  image?: string;
}

export const KnowledgeCard: React.FC<KnowledgeCardProps> = ({ title, description, image }) => {
  const imgSrc = Object.values(images).find((path) => path.includes(image || ""));
  return (
    <div className="default-block-style w-[353px] h-[310px] items-start flex-shrink-0 gap-[15px]">
      {/* Image placeholder */}
      <img src={imgSrc} alt="image" className="w-[323px] h-[121px] rounded-[5px] opacity-100 object-contain" />
      
      {/* Description */}
      <div className="w-[323px] flex flex-col items-start gap-[10px] self-stretch">
        <h2 className="font-semibold text-[20px] leading-[100%] tracking-[-0.03em] text-white flex-none self-stretch">
          {title}
        </h2>
        <p className="font-normal text-[16px] leading-[110%] tracking-[-0.03em] text-white/30 flex-none self-stretch order-1">
          {description}
        </p>
      </div>
    </div>
  );
};