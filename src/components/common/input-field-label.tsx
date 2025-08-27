import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";

interface InputFieldLabelProps {
  label?: string;
  placeholder?: string;
  type?: "text" | "password";
  value?: string;
  errorMessage?: string;
  isDisabled?: boolean;
  className?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  width?: number;
  required?: boolean;
  name?: string;
}

export const InputFieldLabel: React.FC<InputFieldLabelProps> = ({
  label = "",
  placeholder = "",
  type = "text",
  value = "",
  errorMessage = "",
  isDisabled = false,
  className = "",
  onChange,
  onBlur,
  onFocus,
  width = 548,
  required = false,
  name = "",
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [internalValue, setInternalValue] = useState(value);
  const [isHovered, setIsHovered] = useState(false);

  // Update internal value when prop changes
  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    if (onFocus) {
      onFocus();
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    if (onBlur) {
      onBlur();
    }
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  // Determine border color based on state
  const getBorderColor = () => {
    if (errorMessage) return "#ED5050";
    if (isFocused) return "rgba(255, 255, 255, 0.3)";
    if (isDisabled) return "rgba(255, 255, 255, 0.3)";
    if (isHovered) return "rgba(255, 255, 255, 0.3)";
    return "#262626";
  };

  return (
    <div
      className={`flex flex-col items-start ${className}`}
      style={{ 
        width: width === 0 ? "100%" : `${width}px`,
        borderRadius: "10px",
      }}
    >
      {/* Label */}
      {label && (
        <div className="flex flex-row justify-end items-center gap-[2px] mb-[5px]">
          <span
            className="text-[14px] font-normal leading-[120%] text-right text-[rgba(255,255,255,0.3)]"
          >
            {label}
            {required && <span className="text-[#ED5050] ml-1">*</span>}
          </span>
        </div>
      )}

      {/* Input container - Fixed height to prevent layout shifts */}
      <div className="relative w-full h-[72px]">
        <div
          className={`
            box-border flex flex-row items-start w-full
            transition-all duration-200 ease-out
            ${isFocused ? 'border-[1px] border-[rgba(255,255,255,0.3)]' : ''}
          `}
          style={{
            height: "50px", // Fixed height for all states
            border: `1px solid ${getBorderColor()}`,
            borderRadius: "8px",
            padding: "15px",
            gap: type === "password" ? "15px" : undefined,
            transform: isFocused ? "translateY(-1px)" : "translateY(0)",
            boxShadow: isFocused ? "0 2px 4px rgba(0, 0, 0, 0.2)" : "none",
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Input field */}
          <input
            type={type === "password" ? (passwordVisible ? "text" : "password") : type}
            value={internalValue}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={isDisabled}
            placeholder={placeholder}
            name={name}
            className={`
              bg-transparent w-full outline-none
              font-['Inter'] font-normal text-[16px] leading-[110%] tracking-[-0.03em]
              transition-colors duration-200 ease-out
              ${internalValue ? "text-white" : "text-[rgba(255,255,255,0.3)]"}
              ${isDisabled ? "cursor-not-allowed" : ""}
            `}
            style={{
              height: "18px"
            }}
          />

          {/* Password toggle icon */}
          {type === "password" && (
            <div
              className={`
                flex items-center cursor-pointer text-[rgba(255,255,255,0.3)]
                transition-opacity duration-200 ease-out
                ${isDisabled ? "opacity-50" : "hover:opacity-80"}
              `}
              onClick={!isDisabled ? togglePasswordVisibility : undefined}
            >
              <Icon
                icon={passwordVisible ? "lucide:eye" : "lucide:eye-off"}
                width="20"
                height="20"
                className="transition-transform duration-200 hover:scale-110"
              />
            </div>
          )}

          {/* Cursor simulation for focus state */}
          {isFocused && !internalValue && (
            <div
              className="w-[1px] h-[20px] bg-white animate-pulse absolute left-[16px] top-[15px]"
            ></div>
          )}
        </div>

        {/* Error message - Absolute positioning to prevent layout shifts */}
        {errorMessage && (
          <div className="absolute bottom-0 left-0 flex flex-row items-start w-full h-[12px] opacity-100 transition-opacity duration-200 ease-out">
            <span className="text-[12px] font-normal leading-[100%] tracking-[-0.03em] text-[#ED5050]">
              {errorMessage}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};