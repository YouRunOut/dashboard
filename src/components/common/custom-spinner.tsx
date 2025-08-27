import React from "react";

interface CustomSpinnerProps {
  size?: number;
  className?: string;
}

export const CustomSpinner: React.FC<CustomSpinnerProps> = ({ 
  size = 34, 
  className = ""
}) => {
  return (
    <div className={`w-[${size}px] h-[${size}px] ${className}`} style={{ width: size, height: size, aspectRatio: "1/1" }}>
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 34 35" fill="none" className="animate-spin">
        <path 
          d="M17 34.5C16.022 34.5 15.2292 33.7072 15.2292 32.7292C15.2292 31.7512 16.022 30.9583 17 30.9583C24.4328 30.9583 30.4583 24.9328 30.4583 17.5C30.4583 10.0672 24.4328 4.04167 17 4.04167C9.56717 4.04167 3.54167 10.0672 3.54167 17.5C3.54167 19.0597 3.80631 20.5806 4.31785 22.0168C4.64601 22.9381 4.16516 23.951 3.24386 24.2792C2.32255 24.6073 1.30966 24.1265 0.981505 23.2052C0.334563 21.3889 0 19.466 0 17.5C0 8.11116 7.61116 0.5 17 0.5C26.3888 0.5 34 8.11116 34 17.5C34 26.8888 26.3888 34.5 17 34.5Z" 
          fill="white" 
          fillOpacity="0.3"
        />
      </svg>
    </div>
  );
};