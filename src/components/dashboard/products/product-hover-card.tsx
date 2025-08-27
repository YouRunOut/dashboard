import React from "react";
import { motion } from "framer-motion";

interface ProductHoverCardProps {
  product: {
    imageUrl: string;
    name: string;
  };
  position: {
    x: number;
    y: number;
  };
  isVisible: boolean;
}

export function ProductHoverCard({ product, position, isVisible }: ProductHoverCardProps) {
  if (!isVisible) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed z-50 pointer-events-none"
      style={{
        top: position.y,
        left: position.x,
        width: 250,
        height: 349,
        borderRadius: "5px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
      }}
    >
      {/* Photo section */}
      <div 
        className="w-[250px] h-[290px] bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${product.imageUrl})`,
          borderTopLeftRadius: "5px",
          borderTopRightRadius: "5px",
        }}
      />
      
      {/* Title section */}
      <div 
        className="w-[250px] h-[59px] bg-white p-[10px]" 
        style={{ 
          borderBottomLeftRadius: "10px",
          borderBottomRightRadius: "10px"
        }}
      >
        <p 
          className="text-[#111111] text-[12px] font-normal leading-[110%]"
          style={{ letterSpacing: "-0.03em" }}
        >
          {product.name}
        </p>
      </div>
    </motion.div>
  );
}