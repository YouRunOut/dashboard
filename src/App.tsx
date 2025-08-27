import { HeroSection } from "./components/hero-section";
import { FeaturesSection } from "./components/features-section";
import { PricingSection } from "./components/pricing-section";
import { CTASection } from "./components/cta-section";
import { Route, Routes } from "react-router-dom";
import { RegistrationForm } from "./components/registration-form";
import { AnimatePresence } from "framer-motion";
import { PaymentForm } from "./components/payment-form";
import { Header } from "./components/header";
import { LoginForm } from "./components/login-form";
import { DashboardLayout } from "./components/dashboard/dashboard-layout";

export default function App() {
  console.log("current version")
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={
          <main className="min-h-screen bg-white">
            <Header />
            <HeroSection />
            <FeaturesSection />
            <PricingSection />
            <CTASection />
          </main>
        } />
        
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/payment" element={<PaymentForm />} />
        <Route path="/login" element={<LoginForm />} />
        
        {/* Updated dashboard routes to properly handle the base /lk path */}
        <Route path="/lk" element={<DashboardLayout />} />
        <Route path="/lk/:tab" element={<DashboardLayout />} />
        
        {/* Add a catch-all route to handle 404s */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-black">Page Not Found</h1>
              <p className="mt-2 text-gray-600">The page you're looking for doesn't exist.</p>
              <a href="/" className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded">
                Go Home
              </a>
            </div>
          </div>
        } />
      </Routes>
    </AnimatePresence>
  );
}