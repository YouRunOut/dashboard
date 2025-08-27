import { Icon } from "@iconify/react";

interface PaginationButtonProps {
  disabled?: boolean;
  onClick?: () => void;
  direction: "left" | "right";
  variant?: "green" | "dark"; // 👈 две темы
}

export const PaginationButton: React.FC<PaginationButtonProps> = ({
  disabled = false,
  onClick,
  direction,
  variant = "green",
}) => {
  const isGreen = variant === "green";

  const baseClasses =
    "flex items-center justify-center p-[6px] w-[35px] h-[35px] rounded-[5px] transition-opacity";

  const bgClasses = isGreen
    ? disabled
      ? "bg-[#2DFF93] opacity-10 cursor-not-allowed"
      : "bg-[#2DFF93] opacity-100 hover:opacity-40"
    : disabled
      ? "bg-[#1E1E1E] opacity-50 cursor-not-allowed"
      : "bg-[#1E1E1E] opacity-100 hover:opacity-40";

  const iconClasses = isGreen
    ? disabled
      ? "text-[#111] opacity-40"
      : "text-[#111]"
    : disabled
      ? "text-white opacity-30"
      : "text-white";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${bgClasses}`}
    >
      <Icon
        icon={direction === "left" ? "lucide:chevron-left" : "lucide:chevron-right"}
        className={`w-[20px] h-[20px] ${iconClasses}`}
      />
    </button>
  );
};
