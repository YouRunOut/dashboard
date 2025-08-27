import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

type Store = {
  key: string;
  name: string;
};

type StoreSelectorProps = {
  stores: Store[];
};

export const StoreSelector: React.FC<StoreSelectorProps> = ({ stores }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function onSelect(key: string) {
    if (key === "add") {
      alert("Добавить магазин (здесь нужно реализовать логику)");
    } else {
      setSelectedStore(key);
      setIsOpen(false);
    }
  }

  // Варианты анимации для дропдауна
  const dropdownVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: -10 },
  };

  return (
    <div className="w-[248px]" ref={dropdownRef}>
      {/* Кнопка селектора */}
      <button
        type="button"
        className="w-full h-[61px] px-[15px] py-[15px] rounded-[10px] border border-[#262626] bg-[#1E1E1E] hover:bg-[#292929] text-left flex items-center gap-[10px]"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Icon icon="lucide:store" className="text-white text-2xl" />
        <div className="flex flex-col justify-center items-start gap-[2px] flex-1">
          <span className="text-[12px] text-[#FFFFFF4D]">Текущий магазин</span>
          <span className="text-base text-white font-semibold">
            {selectedStore
              ? stores.find((s) => s.key === selectedStore)?.name || selectedStore
              : "Добавить магазин"}
          </span>
        </div>
        <Icon
          icon={isOpen ? "lucide:chevron-up" : "lucide:chevron-down"}
          className="ml-auto text-white transition-transform duration-200"
        />
      </button>

      {/* Дропдаун с анимацией */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="dropdown"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={dropdownVariants}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className=" mt-[5px] shadow-md left-0 z-50 w-full p-3 rounded-[8px] bg-[#1E1E1E] border border-[#262626]" // absolute before
            role="menu"
            aria-label="Store selection"
          >
            {Array.isArray(stores) && stores.length > 0 && (
              stores.map(({ key, name }) => (
                <button
                  key={key}
                  type="button"
                  className="flex items-center gap-2 px-2 py-1 rounded-[8px] w-full text-white hover:bg-[#292929]"
                  onClick={() => onSelect(key)}
                  role="menuitem"
                >
                  <Icon icon="lucide:store" className="text-white" />
                  {name}
                </button>
              ))
            )}

            <button
              className="primary-button mt-2 w-full"
              onClick={() => onSelect("add")}
              type="button"
            >
              Добавить магазин
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
