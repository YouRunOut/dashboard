import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { ProductHoverCard } from "./product-hover-card";

// Interface for column definition
interface Column {
  key: string;
  name: string;
  visible: boolean;
  sortable: boolean;
  // align: "left" | "center" | "right";
}

// Interface for product data
interface Product {
  id: string;
  imageUrl: string;
  name: string;
  sku: string;
  price: string;
  profit: string;
  profitability: string;
  marginality: string;
  annualReturn: string;
  missedRevenue: string;
  expenses: string;
  commission: string;
}

interface ChartItemProps {
  product: Product;
  columns: Column[];
}

export function ChartItem({ product, columns }: ChartItemProps) {
  const [showHoverCard, setShowHoverCard] = useState(false);
  const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });
  const productRef = useRef<HTMLDivElement>(null);
  
  const handleMouseEnter = () => {
    if (!productRef.current) return;
    
    const rect = productRef.current.getBoundingClientRect();
    // Position the hover card to align with the left edge of ChartItem
    setHoverPosition({ 
      x: rect.left, // Changed from rect.right + 10 to align with left edge
      y: rect.top - 150 // Center it vertically
    });
    setShowHoverCard(true);
  };
  
  return (
    <>
      <motion.div
        ref={productRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex items-center border-b border-[#262626] hover:bg-[#1A1A1A]"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setShowHoverCard(false)}
      >
        {columns.map((column) => {
          if (column.key === "name") {
            // Special handling for the product name column
            return (
              <div key={column.key} className="flex-1 min-w-[300px] py-2 px-4">
                <div className="flex items-center gap-3">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                  <div className="flex flex-col">
                    <h4 className="text-white font-medium line-clamp-2">{product.name}</h4>
                    <span className="text-[#FFFFFF4D] text-sm">{product.sku}</span>
                  </div>
                </div>
              </div>
            );
          }

          // For all other columns
          return (
            <div
              key={column.key}
              // className={`w-[150px] py-2 px-4 ${
              //   column.align === "right" ? "text-right" : 
              //   column.align === "center" ? "text-center" : "text-left"
              // }`}
            >
              <span className="text-white">
                {product[column.key as keyof Product]}
              </span>
            </div>
          );
        })}
      </motion.div>
      
      {/* Product Hover Card */}
      <ProductHoverCard 
        product={product} 
        position={hoverPosition} 
        isVisible={showHoverCard} 
      />
    </>
  );
}