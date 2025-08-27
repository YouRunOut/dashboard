import React from "react";
import { motion } from "framer-motion";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Divider,
  Select,
  SelectItem,
  Checkbox,
  Radio,
  RadioGroup,
  Spinner,
  Progress
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { Link as RouteLink, useNavigate } from "react-router-dom";
import { addToast } from "@heroui/react";
import { InputFieldLabel } from "./common/input-field-label";

const paymentMethods = [
  { id: "sbp", name: "СБП", icon: "logos:mastercard" },
  // { id: "paypal", name: "PayPal", icon: "logos:paypal" }
];

const months = Array.from({ length: 12 }, (_, i) => {
  const month = i + 1;
  return { value: month.toString().padStart(2, '0'), label: month.toString().padStart(2, '0') };
});

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 10 }, (_, i) => {
  const year = currentYear + i;
  return { value: year.toString(), label: year.toString() };
});

export function PaymentForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState("credit-card");
  const [progress, setProgress] = React.useState(0);
  const [formData, setFormData] = React.useState({
    cardName: "",
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    saveCard: true,
    plan: "pro"
  });
  const [errors, setErrors] = React.useState({
    cardName: "",
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: ""
  });
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    
    // Format card number with spaces
    if (name === "cardNumber") {
      const formatted = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
      setFormData({
        ...formData,
        [name]: formatted.slice(0, 19) // Limit to 16 digits + 3 spaces
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value
      });
    }
    
    // Clear error when user types
    if (errors[name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  // Handle select changes
  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user selects
    if (errors[name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  // Validate form
  const validateForm = () => {
    let isValid = true;
    const newErrors = { ...errors };
    
    if (!formData.cardName.trim()) {
      newErrors.cardName = "Name on card is required";
      isValid = false;
    }
    
    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
      isValid = false;
    } else if (formData.cardNumber.replace(/\s/g, "").length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits";
      isValid = false;
    }
    
    if (!formData.expiryMonth) {
      newErrors.expiryMonth = "Required";
      isValid = false;
    }
    
    if (!formData.expiryYear) {
      newErrors.expiryYear = "Required";
      isValid = false;
    }
    
    if (!formData.cvv.trim()) {
      newErrors.cvv = "Required";
      isValid = false;
    } else if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = "Invalid CVV";
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === "credit-card" && !validateForm()) return;
    
    setIsLoading(true);
    
    // Simulate payment processing with progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 150);
    
    // Simulate API call
    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      
      setTimeout(() => {
        setIsLoading(false);
        
        // Show success toast
        addToast({
          title: "Payment Successful!",
          description: "Your subscription has been activated. Redirecting to dashboard...",
          color: "success"
        });
        
        // Redirect after a short delay
        setTimeout(() => {
          navigate("/");
        }, 2000);
      }, 500);
    }, 3000);
  };

  // Handle payment method change
  const handlePaymentMethodChange = (value: string) => {
    setPaymentMethod(value);
  };

  // Plan details
  const plans = {
    starter: { name: "Starter", price: "$29", features: ["5 Projects", "10GB Storage", "Basic Support"] },
    pro: { name: "Pro", price: "$99", features: ["15 Projects", "50GB Storage", "Priority Support"] },
    enterprise: { name: "Enterprise", price: "$299", features: ["Unlimited Projects", "1TB Storage", "24/7 Support"] }
  };
  
  const selectedPlan = plans[formData.plan as keyof typeof plans];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-primary-50 to-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl"
      >
        <Card className="shadow-lg">
          <CardHeader className="flex flex-col gap-1 items-center">
            <Button 
              isIconOnly 
              as={RouteLink} 
              to="/register" 
              variant="light" 
              className="absolute left-1 top-4"
            >
              <Icon icon="lucide:arrow-left" className="text-xl" />
            </Button>
            <h1 className="text-2xl font-bold">Complete Your Subscription</h1>
            <p className="text-default-500">Choose your payment method</p>
          </CardHeader>
          <Divider />
          <CardBody className="py-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left column - Payment method selection */}
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
                    <RadioGroup
                      value={paymentMethod}
                      onValueChange={handlePaymentMethodChange}
                      orientation="horizontal"
                      className="gap-4"
                    >
                      {paymentMethods.map((method) => (
                        <Radio
                          key={method.id}
                          value={method.id}
                          className="p-4 border rounded-medium border-default-200"
                          classNames={{
                            base: paymentMethod === method.id ? "border-primary" : ""
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <Icon icon={method.icon} width={32} height={32} />
                            <span>{method.name}</span>
                          </div>
                        </Radio>
                      ))}
                    </RadioGroup>
                  </div>
                  
                  {paymentMethod === "credit-card" ? (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <InputFieldLabel
                        name="cardName"
                        label="Name on Card"
                        placeholder="John Doe"
                        value={formData.cardName}
                        onChange={(value) => setFormData({ ...formData, cardName: value })}
                        errorMessage={errors.cardName}
                        isDisabled={isLoading}
                        required
                        width={0}
                      />
                      
                      <InputFieldLabel
                        name="cardNumber"
                        label="Card Number"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={(value) => {
                          // Format card number with spaces
                          const formatted = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
                          setFormData({ ...formData, cardNumber: formatted.slice(0, 19) });
                        }}
                        errorMessage={errors.cardNumber}
                        isDisabled={isLoading}
                        required
                        width={0}
                      />
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1">
                          <Select
                            label="Month"
                            placeholder="MM"
                            variant="bordered"
                            isRequired
                            isInvalid={!!errors.expiryMonth}
                            errorMessage={errors.expiryMonth}
                            selectedKeys={formData.expiryMonth ? [formData.expiryMonth] : []}
                            onChange={(e) => handleSelectChange("expiryMonth", e.target.value)}
                          >
                            {months.map((month) => (
                              <SelectItem key={month.value} value={month.value}>
                                {month.label}
                              </SelectItem>
                            ))}
                          </Select>
                        </div>
                        <div className="col-span-1">
                          <Select
                            label="Year"
                            placeholder="YYYY"
                            variant="bordered"
                            isRequired
                            isInvalid={!!errors.expiryYear}
                            errorMessage={errors.expiryYear}
                            selectedKeys={formData.expiryYear ? [formData.expiryYear] : []}
                            onChange={(e) => handleSelectChange("expiryYear", e.target.value)}
                          >
                            {years.map((year) => (
                              <SelectItem key={year.value} value={year.value}>
                                {year.label}
                              </SelectItem>
                            ))}
                          </Select>
                        </div>
                        <div className="col-span-1">
                          <InputFieldLabel
                            name="cvv"
                            label="CVV"
                            placeholder="123"
                            value={formData.cvv}
                            onChange={(value) => setFormData({ ...formData, cvv: value })}
                            errorMessage={errors.cvv}
                            isDisabled={isLoading}
                            required
                            width={0}
                          />
                        </div>
                      </div>
                      
                      <Checkbox 
                        name="saveCard"
                        isSelected={formData.saveCard}
                        onValueChange={(checked) => setFormData({...formData, saveCard: checked})}
                      >
                        <span className="text-small">Save card for future payments</span>
                      </Checkbox>
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="p-4 bg-default-50 rounded-medium"
                    >
                      <p className="text-center">
                        You will be redirected to PayPal to complete your payment.
                      </p>
                    </motion.div>
                  )}
                </div>
                
                {/* Right column - Order summary */}
                <div className="md:col-span-1">
                  <Card className="bg-default-50">
                    <CardBody className="p-4">
                      <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Plan</span>
                          <span className="font-medium">{selectedPlan.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Billing</span>
                          <span className="font-medium">Monthly</span>
                        </div>
                        <Divider className="my-2" />
                        <div className="flex justify-between text-lg">
                          <span className="font-semibold">Total</span>
                          <span className="font-bold text-primary">{selectedPlan.price}/mo</span>
                        </div>
                      </div>
                      
                      <div className="mt-6 space-y-2">
                        <h4 className="font-medium">Includes:</h4>
                        <ul className="space-y-2">
                          {selectedPlan.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <Icon icon="lucide:check" className="text-success" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <RadioGroup
                        label="Select Plan"
                        value={formData.plan}
                        onValueChange={(value) => setFormData({...formData, plan: value})}
                        className="mt-4"
                      >
                        <Radio value="starter">Starter - $29/mo</Radio>
                        <Radio value="pro">Pro - $99/mo</Radio>
                        <Radio value="enterprise">Enterprise - $299/mo</Radio>
                      </RadioGroup>
                    </CardBody>
                  </Card>
                </div>
              </div>
              
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <p className="text-center text-default-600">
                    {progress < 100 ? "Processing payment..." : "Payment successful!"}
                  </p>
                  <Progress
                    size="md"
                    value={progress}
                    color="primary"
                    showValueLabel={true}
                    className="max-w-md mx-auto"
                  />
                </motion.div>
              )}
              
              <div className="flex justify-end mt-6">
                <Button 
                  type="submit" 
                  color="primary" 
                  size="lg"
                  isLoading={isLoading}
                  isDisabled={isLoading}
                  className="min-w-[200px]"
                >
                  {isLoading ? "Processing..." : `Pay ${selectedPlan.price}`}
                </Button>
              </div>
              
              <div className="flex items-center justify-center gap-2 text-tiny text-default-500 mt-4">
                <Icon icon="lucide:lock" size={16} />
                <span>Secure payment processed by Stripe</span>
              </div>
            </form>
          </CardBody>
        </Card>
      </motion.div>
    </section>
  );
}