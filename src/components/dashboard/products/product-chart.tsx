import React, { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { SecondaryButton } from "../../common/secondary-button";
import { PaginationButton } from "../../common/pagination_button";
import { Pagination } from "../../common/pagination_count";

import { ChartItem } from "./chart-item";
import { SearchBar } from "../../common/search-bar";
import { SelectField } from "../../../components/common/select-field";
import { ColumnHeader } from "../../common/column-header";

import { useFetchData } from "../../../hooks/useFetchData";

// Типы
interface Column {
  key: string;
  name: string;
  visible: boolean;
  sortable: boolean;
}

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
const supply_count = [
  { key: "all", name: "Все" },
  { key: "50", name: "50" },
  { key: "100", name: "100" },
  { key: "150", name: "150" },
  { key: "200", name: "200" },
  { key: "250", name: "250" },
];

const supplies = [
  { key: "all", name: "Все товары" },
  { key: "active", name: "Активные" },
  { key: "archive", name: "Архивные" },
];

const defaultColumns: Column[] = [
  { key: "name", name: "Название товара", visible: true, sortable: true },
  { key: "price", name: "Цена", visible: true, sortable: true },
  { key: "profit", name: "Прибыль", visible: true, sortable: true },
  { key: "profitability", name: "Рентабельность", visible: true, sortable: true },
  { key: "marginality", name: "Маржинальность", visible: true, sortable: true },
  { key: "annualReturn", name: "Годовая рентабельность", visible: true, sortable: true },
  { key: "missedRevenue", name: "Упущенная выручка", visible: true, sortable: true },
  { key: "expenses", name: "Расходы", visible: true, sortable: true },
  { key: "commission", name: "Комиссия МП", visible: true, sortable: true },
  { key: "ads", name: "Реклама", visible: true, sortable: true },
  { key: "sales", name: "Продажи", visible: true, sortable: true },
  { key: "buyoutPercent", name: "Процент выкупа", visible: true, sortable: true },
  { key: "returns", name: "Возвраты", visible: true, sortable: true },
  { key: "cancellations", name: "Отмены", visible: true, sortable: true },
  { key: "avgReceipt", name: "Средний чек", visible: true, sortable: true },
  { key: "delivered", name: "Доставлено товаров", visible: true, sortable: true },
  { key: "inWarehouse", name: "На складах МП", visible: true, sortable: true },
  { key: "abc", name: "ABC", visible: true, sortable: true },
  { key: "topOutput", name: "Вывод в топ", visible: true, sortable: true },
  { key: "ctr", name: "CTR", visible: true, sortable: true },
  { key: "uniqueVisitors", name: "Уникальные посетители", visible: true, sortable: true },
  { key: "orderConversion", name: "Конверсия в заказ", visible: true, sortable: true },
  { key: "cartConversion", name: "Конверсия в корзину", visible: true, sortable: true },
  { key: "toCart", name: "В корзину", visible: true, sortable: true },
  { key: "productImpressions", name: "Показы карточки товара", visible: true, sortable: true },
  { key: "fbo", name: "FBO", visible: true, sortable: true },
  { key: "fbs", name: "FBS", visible: true, sortable: true },
  { key: "cpcTemplates", name: "CPC трафареты", visible: true, sortable: true },
  { key: "cpmTemplates", name: "CPM трафареты", visible: true, sortable: true },
  { key: "templates", name: "Трафареты", visible: true, sortable: true },
];

const generateSampleProducts = (count: number): Product[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `product-${index + 1}`,
    imageUrl: `https://img.heroui.chat/image/product?w=80&h=80&u=${index}`,
    name: `Товар #${index + 1}`,
    sku: `SKU-${index + 1}`,
    price: "648 ₽",
    profit: "53.12 %",
    profitability: "53.12 %",
    marginality: "53.12 %",
    annualReturn: "53.12 %",
    missedRevenue: "648 ₽",
    expenses: "648 ₽",
    commission: "648 ₽",
  }));
};

interface ProductChartProps {
  onProductSelect?: (productId: string) => void;
  onLoadingStart?: () => void;
  onLoadingEnd?: () => void;
}

export function ProductChart({ onProductSelect, onLoadingStart, onLoadingEnd }: ProductChartProps) {
  const [selectedSupply, setSelectedSupply] = useState<string>("all");
  const [selectedSupplyCount, setSelectedSupplyCount] = useState<string>("50");
  const [products, setProducts] = useState<Product[]>(() => generateSampleProducts(200));
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  const [columns, setColumns] = useState<Column[]>(defaultColumns);

  const [sortColumn, setSortColumn] = useState<string>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 50;
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const { data: metrics, loading: isLoading, error } = useFetchData<any>({
      endpoint: "/dashboard/get_general_store_analytics",
      method: "GET",
      params: { filters: selectedSupply },
      onLoadingStart,
      onLoadingEnd
    });

  useEffect(() => {
    let result = [...products];

    // Поиск
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
      );
    }

    // Сортировка
    result.sort((a, b) => {
      const aValue = a[sortColumn as keyof Product] || "";
      const bValue = b[sortColumn as keyof Product] || "";
      return sortDirection === "asc"
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });

    setFilteredProducts(result);
    setCurrentPage(1);
  }, [products, searchQuery, sortColumn, sortDirection]);

  const visibleColumns = columns.filter(c => c.visible);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));

  const handleSort = (id: string) => {
    if (sortColumn === id) {
      setSortDirection(prev => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortColumn(id);
      setSortDirection("asc");
    }
  };

  const handleExport = () => {
    console.log("Exporting table data", filteredProducts);
    alert(`Exporting ${filteredProducts.length} products to CSV`);
  };

  

  return (
    <div className="flex flex-col items-start gap-[15px] w-[1564px] h-[915px]">
      
      {/* Headline */}
      <div className="flex justify-between items-center self-stretch px-0 py-[10px] pl-[15px]">
        <h1 className="heading-h1">Товары</h1>
      </div>


      {/* work space */}
      <div className="flex flex-col items-start gap-[10px] w-full self-stretch">
        
        {/* nav */}
        <div className="flex flex-row justify-between items-center w-full">
          <SearchBar placeholder="Поиск по товарам, артикулу" value={searchQuery} onChange={setSearchQuery} />

          <div className="flex flex-row items-center gap-[10px]">
            <div className="flex flex-row items-center gap-[10px]">
              <SelectField
                options={supplies}
                value={selectedSupply}
                onChange={(value) => {
                  if (typeof value === "string") {
                    setSelectedSupply(value);
                  }
                }}
                placeholder=""
                height={40}
                width={215}
              />
              <SelectField
                multiple
                options={defaultColumns}
                value={visibleColumns.map(c => c.key)} // берём ключи включённых колонок
                onChange={(value) => {
                  if (Array.isArray(value)) {
                    setColumns(prev =>
                      prev.map(col => ({
                        ...col,
                        visible: value.includes(col.key) // true если выбран, false если убран
                      }))
                    );
                  }
                }}
                placeholder="Настроить столбцы"
                height={40}
                width={215}
              />
            </div>
            <SecondaryButton 
              className="flex p-[10px_40px] justify-center items-center gap-[5px]"
              onPress={handleExport}
              startContent={<Icon icon="lucide:download" className="text-inherit" />}
            >
              Скачать таблицу
            </SecondaryButton>
          </div>
        </div>
        
        {/* Table */}
        <div className="w-[1564px] default-block-style">
          {/* Область с горизонтальным скроллом */}
          <div className="overflow-x-auto">
            {/* Заголовки */}
            <div className="flex flex-row items-center w-max gap-[1px]">
              {visibleColumns.map((col, index) => (
                <ColumnHeader
                  key={col.key}
                  title={col.name}
                  sortable={col.sortable}
                  sortOrder={sortColumn === col.key ? sortDirection : "none"}
                  onSortChange={() => handleSort(col.key)}
                  rounded={
                    index === 0
                      ? "left"
                      : index === visibleColumns.length - 1
                      ? "right"
                      : "none"
                  }
                  className={
                    col.key === "name"
                      ? "flex-1 min-w-[300px]"
                      : "w-[150px]"
                  }
                />
              ))}
            </div>

            {/* Таблица */}
            <div className="w-full h-[700px] overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="w-8 h-8 border-t-2 border-[#2DFF93] rounded-full animate-spin"></div>
                </div>
              ) : paginatedProducts.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <p className="text-[#FFFFFF4D] text-2xl font-normal">
                    Ничего не найдено
                  </p>
                </div>
              ) : (
                <div className="flex flex-col w-full">
                  {paginatedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="cursor-pointer hover:bg-[#1D1D1D]"
                      onClick={() => onProductSelect?.(product.id)}
                    >
                      <ChartItem product={product} columns={visibleColumns} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Пагинация */}
          <div className="flex flex-row justify-between items-center w-[1519px] h-[35px] mt-[10px] self-stretch z-2">
            
            {/* Левая часть */}
            <div className="flex flex-row items-center gap-[15px]">
              {/* Блок "Показано" */}
              <div className="flex flex-row items-center gap-[10px]">
                <span className=" text-sm leading-[120%] text-center text-white/30">
                  Показывать товаров
                </span>

                <SelectField
                  options={supply_count}
                  value={selectedSupplyCount}
                  onChange={(value) => {
                    if (typeof value === "string") {
                      setSelectedSupply(value);
                    }
                  }}
                  placeholder=""
                  height={40}
                  width={100}
                />
              </div>
              
              <div className="flex flex-row items-center gap-[10px]">
                {/* Кнопка назад */}
                <PaginationButton
                  variant="dark"
                  direction="left"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                />
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => setCurrentPage(page)}
                />
                {/* Кнопка вперед */}
                <PaginationButton
                  variant="dark"
                  direction="right"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                />
              </div>


            </div>

            {/* Правая часть (пагинация) */}
            <div className="flex flex-row items-center gap-[10px]">
              {/* Кнопка назад */}
              <PaginationButton
                variant="green"
                direction="left"
                // disabled={currentPage === 1}
                // onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              />
              {/* Кнопка вперед */}
              <PaginationButton
                variant="green"
                direction="right"
                // disabled={currentPage === totalPages}
                // onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              />
            </div>
          </div>
        </div>      
      </div>
    </div>
  );
}
