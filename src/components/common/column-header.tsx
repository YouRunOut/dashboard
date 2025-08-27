import { Icon } from "@iconify/react";

export type SortOrder = "none" | "asc" | "desc";

interface ColumnHeaderProps {
  title: string;
  sortable?: boolean;
  sortOrder?: SortOrder;
  onSortChange?: () => void;
  align?: "left" | "center" | "right";
  rounded?: "left" | "right" | "none";
  className?: string;
}

export const ColumnHeader: React.FC<ColumnHeaderProps> = ({
  title,
  sortable = false,
  sortOrder = "none",
  onSortChange,
  align = "left",
  rounded = "none",
  className = "",
}) => {
  const roundedClass =
    rounded === "left" ? "rounded-tl-[10px]" :
    rounded === "right" ? "rounded-tr-[10px]" : "";

  const alignClass =
    align === "right" ? "text-right" :
    align === "center" ? "text-center" : "text-left";

  return (
    <div
      className={`inline-flex h-[60px] p-[15px] items-center bg-[#111] ${roundedClass} ${className} w-full`}
    >
      <button
        type="button"
        onClick={sortable ? onSortChange : undefined}
        className="flex items-center justify-between gap-[8px] select-none w-full"
        aria-label="Изменить сортировку"
      >
        <span
          className={`text-white font-inter font-medium text-[14px] leading-[110%] tracking-[-0.03em] break-words whitespace-normal`}
        >
          {title}
        </span>

        {sortable && (
          <>
            {sortOrder === "none" && <Icon icon="lucide:arrow-up-down" className="w-4 h-4 text-white flex-shrink-0" />}
            {sortOrder === "asc"  && <Icon icon="lucide:arrow-up"      className="w-4 h-4 text-white flex-shrink-0" />}
            {sortOrder === "desc" && <Icon icon="lucide:arrow-down"    className="w-4 h-4 text-white flex-shrink-0" />}
          </>
        )}
      </button>
    </div>
  );
};
