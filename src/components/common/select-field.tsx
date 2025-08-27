import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

export interface SelectFieldOption {
  key: string;
  name: string;
}

export interface SelectFieldProps {
  options: SelectFieldOption[];
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  multiple?: boolean;
  selectAllEnabled?: boolean;
  width?: number;
  height?: number;
  className?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  options,
  value = "",
  onChange,
  placeholder = "Выберите опцию",
  disabled = false,
  error = "",
  multiple = false,
  selectAllEnabled = false,
  width = 230,
  height = 40,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string>(
    typeof value === "string" ? value : ""
  );
  const [selectedValues, setSelectedValues] = useState<string[]>(
    Array.isArray(value) ? value : typeof value === "string" && value ? [value] : []
  );
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const totalOptionsCount = options.length + (multiple && selectAllEnabled ? 1 : 0);
  const shouldScroll = totalOptionsCount > 6;
  const [openUp, setOpenUp] = useState(false);

  useEffect(() => {
    if (isOpen && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      // 250px = условная высота дропдауна (или maxHeight)
      if (spaceBelow < 250 && spaceAbove > spaceBelow) {
        setOpenUp(true);
      } else {
        setOpenUp(false);
      }
    }
  }, [isOpen]);


  useEffect(() => {
  if (multiple) {
    // value может быть string или string[]
    if (Array.isArray(value)) {
      setSelectedValues(value);
    } else if (typeof value === "string" && value) {
      setSelectedValues([value]);
    } else {
      setSelectedValues([]);
    }
  } else {
    if (Array.isArray(value) && value.length > 0) {
      setSelectedValue(value[0]);
    } else if (typeof value === "string") {
      setSelectedValue(value);
    } else {
      setSelectedValue("");
    }
  }
}, [value, multiple]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = () => {
    if (!disabled) setIsOpen(!isOpen);
  };

  const getSelectedOptionName = () => {
    if (multiple) {
      if (selectedValues.length === 0) return placeholder;
      const first = options.find(o => o.key === selectedValues[0]);
      if (selectedValues.length === 1) return first?.name || placeholder;
      return `${first?.name || ""} (${selectedValues.length})`;
    }
    const selected = options.find(o => o.key === selectedValue);
    return selected ? selected.name : placeholder;
  };

  const handleSelect = (key: string) => {
    if (disabled) return;

    if (multiple) {
      if (selectAllEnabled && key === "__select_all__") {
        if (selectedValues.length === options.length) {
          setSelectedValues([]);
          onChange && onChange("");
        } else {
          const allKeys = options.map(o => o.key);
          setSelectedValues(allKeys);
          onChange && onChange(allKeys[0] || "");
        }
        return;
      }

      const newValues = [...selectedValues];
      const index = newValues.indexOf(key);
      if (index === -1) {
        newValues.push(key);
      } else {
        newValues.splice(index, 1);
      }
      setSelectedValues(newValues);
      onChange && onChange(newValues || "");
    } else {
      setSelectedValue(key);
      setIsOpen(false);
      onChange && onChange(key);
    }
  };

  const isOptionSelected = (key: string) =>
    multiple ? selectedValues.includes(key) : selectedValue === key;

  const getFieldStyle = () => {
    if (disabled) return "bg-[#1E1E1E] opacity-35 border border-[#262626]";
    if (error) return "bg-[#1E1E1E] border border-[#ED5050]";
    return "bg-[#1E1E1E] border border-[#262626]";
  };

  const isAllSelected = multiple && selectedValues.length === options.length;

  return (
    <div
      className={`relative ${className}`}
      ref={containerRef}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <div
        className={`
          flex px-[15px] py-[8px] h-full items-center gap-[5px] rounded-[5px] select-none
          ${getFieldStyle()}
          ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
        `}
        onClick={toggleDropdown}
        onMouseEnter={() => !disabled && setIsHovered(true)}
        onMouseLeave={() => !disabled && setIsHovered(false)}
      >
        <span
          className={`
            flex-1 font-sans font-medium text-[14px] leading-[110%] tracking-[-0.03em]
            ${selectedValue || selectedValues.length ? "text-white" : "text-[rgba(255,255,255,0.3)]"}
          `}
        >
          {getSelectedOptionName()}
        </span>
        <Icon
          icon={isOpen ? "lucide:chevron-up" : "lucide:chevron-down"}
          className="text-white w-[24px] h-[24px]"
        />
      </div>

      {error && (
        <div className="absolute -bottom-5 left-0">
          <span className="text-[12px] text-[#ED5050]">{error}</span>
        </div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: openUp ? 10 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: openUp ? 10 : -10 }}
            transition={{ duration: 0.2 }}
            className={`absolute z-50 border border-[#262626] rounded-[8px] bg-[#1E1E1E] ${
              openUp ? "bottom-full mb-1" : "top-full mt-1"
            }`}
            style={{
              width: width ? `${width}px` : "300px",
              ...(shouldScroll
                ? {
                    maxHeight: "242px",
                    overflowY: "auto",
                    scrollbarWidth: "thin",
                    scrollbarColor: "#FFFFFF #1E1E1E",
                  }
                : {}),
            }}
          >
            <div className="flex flex-col items-start py-[10px]">
              {/* Select All */}
              {multiple && selectAllEnabled && (
                <div
                  className={`
                    flex flex-row items-center px-[20px] py-[10px] w-full h-[37px] border-b border-[#262626]
                    ${isAllSelected ? "bg-[#292929]" : "hover:bg-[#292929]"} cursor-pointer
                  `}
                  onClick={() => handleSelect("__select_all__")}
                >
                  <div className="mr-[10px]">
                    <div
                      className={`
                        w-[16px] h-[16px] border border-white rounded-[1px] relative
                        ${isAllSelected ? "bg-white" : "bg-transparent"}
                      `}
                    >
                      {isAllSelected && (
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0">
                          <path d="M11.375 3.5L5.25 9.625L2.625 7" stroke="#1E1E1E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-white font-sans font-normal text-[14px] leading-[120%]">
                    Все
                  </span>
                </div>
              )}

              {/* Options */}
              {options.map((option) => (
                <div
                  key={option.key}
                  className={`
                    flex flex-row items-center px-[20px] py-[10px] w-full h-[37px]
                    ${isOptionSelected(option.key) ? "bg-[#292929]" : "hover:bg-[#292929]"}
                    cursor-pointer
                  `}
                  onClick={() => handleSelect(option.key)}
                >
                  {multiple && (
                    <div className="mr-[10px]">
                      <div
                        className={`
                          w-[16px] h-[16px] border border-white rounded-[1px] relative
                          ${isOptionSelected(option.key) ? "bg-white" : "bg-transparent"}
                        `}
                      >
                        {isOptionSelected(option.key) && (
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0">
                            <path d="M11.375 3.5L5.25 9.625L2.625 7" stroke="#1E1E1E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                    </div>
                  )}
                  <span className="text-white font-sans font-normal text-[14px] leading-[120%]">
                    {option.name}
                  </span>
                </div>
              ))}

              {options.length === 0 && (
                <div className="flex justify-center items-center w-full py-4 text-[rgba(255,255,255,0.3)]">
                  Нет доступных опций
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
