import React, { useState } from "react";
import { 
  Button, 
  Navbar, 
  NavbarBrand, 
  NavbarContent, 
  Avatar, 
  Dropdown, 
  DropdownTrigger, 
  DropdownMenu, 
  DropdownItem,
  Card
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { Link as RouteLink, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { DashboardSidebar } from "./dashboard-sidebar";
import { DashboardMetrics } from "./dashboard-metrics";
import { DashboardCharts } from "./dashboard-charts";
import { DashboardActivity } from "./dashboard-activity";
import { AnalyticsDashboard } from "./analytics/analytics-dashboard";
import { ProductAnalytics } from "./analytics/product-analytics"; // Added new import
import { ProductChart } from "./products/product-chart"; // Added new import
import { ProductAnalyticsDetail } from "./products/product-analytics-detail"; // Add this import
import { Spinner } from "@heroui/react";
import { ReportCreator } from "./sections/report-creator";
import { FinancePanel } from "./sections/finance-panel";
import { ProfileSettings } from "./sections/profile-settings";
import { KnowledgeBase } from "./sections/knowledge-base";
import { HelpCenter } from "./sections/help-center";
import { BillingPlans } from "./sections/billing-plans";
import { DocumentsSection } from "./sections/documents-section";

export function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  
  // Fix: Move useLocation() hook before the useState that uses it
  const navigate = useNavigate();
  const location = useLocation();
  
  const [activeTab, setActiveTab] = useState(() => {
    const path = location.pathname.split('/');
    const currentTab = path[path.length - 1];
    
    // If current path is just "/lk", set activeTab to "main"
    if (currentTab === "lk") {
      return "main";
    }
    
    const allTabs = ['main', 'report', 'finance', 'profile', 'knowledge', 'help', 'billing', 'documents'];
    return allTabs.includes(currentTab) ? currentTab : 'main';
  });
  
  const handleSectionChange = (tab: string) => {
    setActiveTab(tab);
    
    if (tab === 'main') {
      navigate('/lk', { replace: true });
    } else {
      navigate(`/lk/${tab}`, { replace: true });
    }
  };

  const handleLogout = () => {
    navigate("/");
  };

  const handleProductSelect = (productId: string) => {
    setSelectedProductId(productId);
    // When a product is selected, we want to clear the active tab
    setActiveTab('');
  };

  const handleBackToProducts = () => {
    setSelectedProductId(null);
    setActiveTab('main');
  };

  return (
    <div className="min-h-screen bg-sidebar-bg flex text-white font-sans">
      {/* Loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-[#11111180] backdrop-blur-[15px] z-50 flex items-center justify-center">
          <div className="w-[34px] h-[34px]">
            <Spinner size="lg" color="success" className="text-[#2DFF93]" />
          </div>
        </div>
      )}
      
      {/* Sidebar - updated with activeTab and onSectionChange */}
      <motion.div
        initial={{ width: isSidebarOpen ? 300 : 109 }}
        animate={{ width: isSidebarOpen ? 300 : 109 }}
        transition={{ duration: 0.3 }}
        className="h-screen pl-[20px] py-[20px] overflow-hidden"
      >
        {isSidebarOpen && (
          <DashboardSidebar 
            onCollapse={() => setIsSidebarOpen(false)} 
            onLogout={handleLogout}
            activeTab={activeTab}
            onSectionChange={handleSectionChange}
          />
        )}
      </motion.div>

      {/* Main Content - now conditionally renders based on activeTab or selectedProductId */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-1 p-4 bg-sidebar-bg text-white h-screen overflow-y-auto font-sans"
      >
        {/* Toggle button */}
        {!isSidebarOpen && (
          <Button
            isIconOnly
            variant="flat"
            className="bg-panel-bg text-white mb-4"
            onPress={() => setIsSidebarOpen(true)}
          >
            <Icon icon="lucide:menu" className="text-xl" />
          </Button>
        )}
        
        {/* Dashboard content - conditionally rendered based on activeTab or selectedProductId */}
        <div className="w-[1564px] flex flex-col gap-[30px]">
          {selectedProductId ? (
            <ProductAnalyticsDetail 
              productId={selectedProductId} 
              onBack={handleBackToProducts}
            />
          ) : (
            <>
              {(activeTab === 'main' || location.pathname === '/lk') && (
                <>
                  <AnalyticsDashboard 
                    onLoadingStart={() => setIsLoading(true)} 
                    onLoadingEnd={() => setIsLoading(false)} 
                  />
                  <ProductAnalytics 
                    onLoadingStart={() => setIsLoading(true)} 
                    onLoadingEnd={() => setIsLoading(false)} 
                  />
                  <ProductChart onProductSelect={handleProductSelect} />
                </>
              )}
              
              {activeTab === 'report' && <ReportCreator />}
              {activeTab === 'finance' && <FinancePanel />}
              {activeTab === 'profile' && <ProfileSettings />}
              {activeTab === 'knowledge' && <KnowledgeBase />}
              {activeTab === 'help' && <HelpCenter />}
              {activeTab === 'billing' && <BillingPlans />}
              {activeTab === 'documents' && <DocumentsSection />}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}