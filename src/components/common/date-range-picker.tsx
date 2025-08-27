import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

interface DateRangePickerProps {
  onChange?: (range: { start: Date | null; end: Date | null }) => void;
  placeholder?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  onChange,
  placeholder = "дд.мм.гггг — дд.мм.гггг",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectingEnd, setSelectingEnd] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Format date as dd.mm.yyyy
  const formatDate = (date: Date | null): string => {
    if (!date) return "";
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  // Get display value for input
  const getDisplayValue = (): string => {
    if (startDate && endDate) {
      return `${formatDate(startDate)} — ${formatDate(endDate)}`;
    }
    if (startDate) {
      return `${formatDate(startDate)} — дд.мм.гггг`;
    }
    return placeholder;
  };

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Get days in month
  const getDaysInMonth = (year: number, month: number): number => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get day of week for first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (year: number, month: number): number => {
    const day = new Date(year, month, 1).getDay();
    // Convert Sunday (0) to 6, so that Monday is 0
    return day === 0 ? 6 : day - 1;
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const days = [];

    // Add empty cells for days before the first day of month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(currentYear, currentMonth, i));
    }

    return days;
  };

  // Go to previous month
  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  // Go to next month
  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Handle date click
  const handleDateClick = (date: Date) => {
    if (!selectingEnd && (!startDate || (endDate && startDate))) {
      setStartDate(date);
      setEndDate(null);
      setSelectingEnd(true);
    } else {
      // Ensure end date is later than start date
      if (startDate && date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
      setSelectingEnd(false);
      
      // Notify parent component
      if (startDate && onChange) {
        onChange({
          start: startDate < date ? startDate : date,
          end: startDate < date ? date : startDate,
        });
      }
    }
  };

  // Handle create button click
  const handleCreate = () => {
    if (startDate && endDate) {
      if (onChange) {
        onChange({ start: startDate, end: endDate });
      }
      setIsOpen(false);
    }
  };

  // Check if date is selected
  const isSelected = (date: Date) => {
    if (!startDate) return false;
    
    if (!endDate) {
      return date.getDate() === startDate.getDate() && 
             date.getMonth() === startDate.getMonth() && 
             date.getFullYear() === startDate.getFullYear();
    }
    
    const time = date.getTime();
    return time >= startDate.getTime() && time <= endDate.getTime();
  };

  // Check if date is today
  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() && 
           date.getMonth() === today.getMonth() && 
           date.getFullYear() === today.getFullYear();
  };

  // Check if date is start or end of range
  const isRangeEnd = (date: Date) => {
    if (!startDate || !endDate) return false;
    
    const isStart = date.getDate() === startDate.getDate() && 
                   date.getMonth() === startDate.getMonth() && 
                   date.getFullYear() === startDate.getFullYear();
                   
    const isEnd = date.getDate() === endDate.getDate() && 
                 date.getMonth() === endDate.getMonth() && 
                 date.getFullYear() === endDate.getFullYear();
                 
    return isStart || isEnd;
  };

  // Get month name
  const getMonthName = (month: number): string => {
    const monthNames = [
      "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
      "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
    ];
    return monthNames[month];
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Date range input */}
      <div
        className="flex w-[300px] p-[8px] pl-[15px] items-center gap-[10px] rounded-[8px] border border-[#262626] bg-[#1E1E1E] cursor-pointer"
        onClick={toggleDropdown}
      >
        <Icon icon="lucide:calendar" className="text-white" />
        <span className="text-gray-400 flex-grow">{getDisplayValue()}</span>
        <Icon 
          icon="lucide:chevron-down" 
          className={`text-white transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </div>
      
      {/* Calendar dropdown - Updated with default block style */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 mt-2 w-[300px] rounded-[15px] border border-[#262626] bg-[#171717]"
          >
            {/* Calendar content - Updated with column direction and padding */}
            <div className="flex flex-col items-start gap-[4px] p-[12px] pb-[10px]">
              {/* Calendar header */}
              <div className="flex justify-between items-center w-full mb-2">
                <button 
                  className="text-white p-2 focus:outline-none" 
                  onClick={prevMonth}
                >
                  <Icon icon="lucide:chevron-left" className="text-white text-xl" />
                </button>
                
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 cursor-pointer bg-[#1E1E1E] rounded px-2 py-1">
                    <span className="text-white">{getMonthName(currentMonth)}</span>
                    <Icon icon="lucide:chevron-down" className="text-white text-sm" />
                  </div>
                  
                  <div className="flex items-center gap-1 cursor-pointer bg-[#1E1E1E] rounded px-2 py-1">
                    <span className="text-white">{currentYear}</span>
                    <Icon icon="lucide:chevron-down" className="text-white text-sm" />
                  </div>
                </div>
                
                <button 
                  className="text-white p-2 focus:outline-none" 
                  onClick={nextMonth}
                >
                  <Icon icon="lucide:chevron-right" className="text-white text-xl" />
                </button>
              </div>
              
              {/* Calendar weekdays - Updated styles */}
              <div className="grid grid-cols-7 gap-1 w-full">
                {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
                  <div
                    key={day}
                    className="h-8 flex items-center justify-center text-sm text-gray-400"
                  >
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar days - Updated with rounded corners and selection styles */}
              <div className="grid grid-cols-7 gap-1 w-full">
                {generateCalendarDays().map((day, index) => {
                  // Determine if this day is start, end or in between
                  const isStart = day && startDate && 
                    day.getDate() === startDate.getDate() && 
                    day.getMonth() === startDate.getMonth() && 
                    day.getFullYear() === startDate.getFullYear();
                  
                  const isEnd = day && endDate && 
                    day.getDate() === endDate.getDate() && 
                    day.getMonth() === endDate.getMonth() && 
                    day.getFullYear() === endDate.getFullYear();
                  
                  const isBetween = day && startDate && endDate && 
                    day.getTime() > startDate.getTime() && 
                    day.getTime() < endDate.getTime();
                  
                  return (
                    <div
                      key={index}
                      className={`flex h-[36px] justify-center items-center flex-1 text-white text-lg
                        ${!day ? "invisible" : ""}
                        ${isStart ? "bg-[#2DFF93] text-[#111111] rounded-l-[8px]" : ""}
                        ${isEnd ? "bg-[#2DFF93] text-[#111111] rounded-r-[8px]" : ""}
                        ${isBetween ? "bg-[#292929] p-[10px_4px_9px_4px]" : ""}
                        ${day && !isSelected(day) && !isToday(day) ? "hover:bg-[#262626] cursor-pointer" : ""}
                      `}
                      onClick={() => day && handleDateClick(day)}
                    >
                      {day ? day.getDate() : ""}
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Create button - Updated with new styles */}
            <button
              className="flex p-[15px_10px] justify-center items-center gap-[10px] w-full bg-[#2DFF93] text-[#111111] font-semibold text-lg rounded-[5px] mx-auto mb-[10px] max-w-[calc(100%-20px)] hover:bg-[#1ae67d] transition-colors"
              onClick={handleCreate}
              disabled={!startDate || !endDate}
            >
              Создать
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};