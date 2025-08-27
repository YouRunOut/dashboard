import React, { useState } from "react";
import { Icon } from "@iconify/react";

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Поиск...",
  value = "",
  onChange,
  className = "",
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    onChange?.(val);
  };

  const filled = inputValue.trim().length > 0;

  const stateClass = isFocused
    ? "bg-[#171717] border-[#262626]"
    : filled
    ? "bg-[#1E1E1E] border-[#262626]"
    : "bg-[#1E1E1E] border-[#262626] hover:bg-[#1E1E1E]";

  return (
    <div
      className={`flex flex-row items-center px-[15px] py-[8px] gap-[5px] w-[300px] h-[40px] border rounded-full transition-colors duration-200 ${stateClass} ${className}`}
    >
      <Icon
        icon="lucide:search"
        className="w-[24px] h-[24px] text-white opacity-50"
      />
      <input
        type="text"
        className="bg-transparent outline-none border-none w-full h-[15px] text-[14px] font-medium leading-[110%] tracking-[-0.03em] text-white placeholder:text-white/30"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  );
};