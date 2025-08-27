import React from "react";
import { Button, Select, SelectItem } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { SidebarButton } from "../common/sidebar-button";
import { StoreSelector } from "../common/store-selector";

// Define prop types for the sidebar
interface DashboardSidebarProps {
  onCollapse: () => void;
  onLogout: () => void;
  activeTab: string;
  onSectionChange: (tab: string) => void;
}

// Create route mapping for menu items with tab keys
const ROUTES = {
  main: "/lk",
  report: "/lk/report",
  finance: "/lk/finance",
  profile: "/lk/profile",
  knowledge: "/lk/knowledge",
  help: "/lk/help",
  billing: "/lk/billing",
  documents: "/lk/documents",
};

// Updated menu items with tab values
const menuItems = [
  { 
    name: "Главная страница", 
    icon: "lucide:layout-dashboard",
    tab: "main"
  },
  { 
    name: "Создать отчет", 
    icon: "lucide:plus-circle",
    tab: "report"
  },
  { 
    name: "Финансы", 
    icon: "lucide:database",
    tab: "finance"
  },
];

// Updated profile items with tab values
const profileItems = [
  { 
    name: "Настройка профиля", 
    icon: "lucide:user",
    tab: "profile"
  },
  { 
    name: "База знаний", 
    icon: "lucide:book-open",
    tab: "knowledge"
  },
  { 
    name: "Помощь", 
    icon: "lucide:help-circle",
    tab: "help"
  },
  { 
    name: "Тарифы и оплата", 
    icon: "lucide:credit-card",
    tab: "billing" 
  },
  { 
    name: "Документы", 
    icon: "lucide:file-text",
    tab: "documents"
  },
];

export function DashboardSidebar({ onCollapse, onLogout, activeTab, onSectionChange }: DashboardSidebarProps) {
  const navigate = useNavigate();
  
  // Handle section change
  const handleSectionChange = (tab: string) => {
    onSectionChange(tab);
    // No need to navigate here - the parent component will handle it
  };
  
  const [isStoreDropdownOpen, setIsStoreDropdownOpen] = React.useState(false);
  const [selectedStore, setSelectedStore] = React.useState<string | null>(null);
  
  {/* Sidebar */}
  return (
    <div className="w-full h-full p-[15px] default-block-style justify-between items-start">
      
      {/* Frame 20 */}
      <div className="w-full flex flex-col items-start gap-[35px]">
        
        {/* Logo */}
        <h1 className="flex justify-center items-center aspect-[248/40] text-4xl font-bold">
          <span className="text-white">Metrix</span>
          <span className="text-gray-400">Sense</span>
        </h1>
        
        {/* Frame 16 */}
        <div className="flex flex-col items-start gap-[15px] self-stretch">
          {/* Store Selector */}
          <StoreSelector stores={[]} />
          
          {/* Main Navigation - First Group - Updated to handle tab selection */}
          <div className="default-section-style w-full items-start self-stretch">
            {menuItems.map((item) => (
              <SidebarButton
                key={item.name}
                name={item.name}
                icon={item.icon}
                tab={item.tab}
                isActive={activeTab === item.tab}
                onClick={() => handleSectionChange(item.tab)}
              />
            ))}
          </div>

          {/* Profile Navigation */}
          <div className="default-section-style w-full items-start self-stretch">
            {profileItems.map((item) => (
              <SidebarButton
                key={item.name}
                name={item.name}
                icon={item.icon}
                tab={item.tab}
                isActive={activeTab === item.tab}
                onClick={() => handleSectionChange(item.tab)}
              />
            ))}
          </div>

        </div>
      </div>
      
      {/* Logout Button */}
      <SidebarButton
        key="Выйти из аккаунта"
        name="Выйти из аккаунта"
        icon="lucide:log-out"
        tab="log-out"
        onClick={onLogout}
      />
    </div>
  );
}