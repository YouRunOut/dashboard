interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-row items-center gap-[5px] w-[52px] h-[17px]">
      {pages.map((page, index) => (
        <span
          key={page}
          className={`font-inter font-normal text-[14px] leading-[120%] text-center 
            ${page === currentPage ? "text-white" : "text-[rgba(255,255,255,0.3)]"}`}
          style={{
            width: `${index === 0 ? 7 : index === 1 ? 9 : index === 2 ? 12 : 9}px`,
            height: "17px",
            flex: "none",
            order: index,
          }}
          onClick={() => onPageChange && onPageChange(page)}
        >
          {page}
        </span>
      ))}
    </div>
  );
};
