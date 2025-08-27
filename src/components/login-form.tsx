import React from "react";
import { motion } from "framer-motion";
import { 
  Button, 
  Card, 
  CardBody, 
  CardHeader, 
  Input, 
  Checkbox, 
  Divider 
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { Link as RouteLink, useNavigate } from "react-router-dom";
import { addToast } from "@heroui/react";
import { InputFieldLabel } from "./common/input-field-label";

export function LoginForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    email: "",
    password: "",
    rememberMe: true
  });
  const [errors, setErrors] = React.useState({
    email: "",
    password: ""
  });
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
    
    // Clear error when user types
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
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
      isValid = false;
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      
      // Show success toast
      addToast({
        title: "Login Successful!",
        description: "Welcome back! Redirecting to dashboard...",
        color: "success"
      });
      
      // Redirect to dashboard
      setTimeout(() => {
        navigate("/lk");
      }, 1000);
    }, 1500);
  };

  // Handle social login
  const handleSocialLogin = (provider: string) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      
      addToast({
        title: `${provider} Login`,
        description: `Authenticating with ${provider}...`,
        color: "primary"
      });
      
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        navigate("/lk");
      }, 1000);
    }, 1200);
  };

  // Handle forgot password
  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    addToast({
      title: "Password Reset",
      description: "Check your email for password reset instructions",
      color: "default"
    });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-primary-50 to-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-lg">
          <CardHeader className="flex flex-col gap-1 items-center">
            <Button 
              isIconOnly 
              as={RouteLink} 
              to="/" 
              variant="light" 
              className="absolute left-1 top-4"
            >
              <Icon icon="lucide:arrow-left" className="text-xl" />
            </Button>
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="text-default-500">Log in to your account</p>
          </CardHeader>
          <Divider />
          <CardBody className="py-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <InputFieldLabel
                  name="email"
                  label="Email"
                  placeholder="Enter your email"
                  type="text"
                  value={formData.email}
                  onChange={(value) => setFormData({ ...formData, email: value })}
                  errorMessage={errors.email}
                  isDisabled={isLoading}
                  required
                  width={0}
                />
                
                <InputFieldLabel
                  name="password"
                  label="Password"
                  placeholder="Enter your password"
                  type="password"
                  value={formData.password}
                  onChange={(value) => setFormData({ ...formData, password: value })}
                  errorMessage={errors.password}
                  isDisabled={isLoading}
                  required
                  width={0}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Checkbox 
                  name="rememberMe"
                  isSelected={formData.rememberMe}
                  onValueChange={(checked) => setFormData({...formData, rememberMe: checked})}
                >
                  <span className="text-small">Remember me</span>
                </Checkbox>
                
                <a 
                  href="#" 
                  onClick={handleForgotPassword}
                  className="text-small text-primary"
                >
                  Forgot password?
                </a>
              </div>
              
              <Button 
                type="submit" 
                color="primary" 
                fullWidth 
                size="lg"
                isLoading={isLoading}
                isDisabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Log In"}
              </Button>
              
              <div className="flex items-center gap-4 py-2">
                <Divider className="flex-1" />
                <span className="text-default-500 text-small">OR</span>
                <Divider className="flex-1" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  variant="bordered" 
                  startContent={<Icon icon="logos:google-icon" />}
                  isDisabled={isLoading}
                  onPress={() => handleSocialLogin("Google")}
                >
                  Google
                </Button>
                <Button 
                  variant="bordered" 
                  startContent={<Icon icon="logos:github-icon" />}
                  isDisabled={isLoading}
                  onPress={() => handleSocialLogin("GitHub")}
                >
                  GitHub
                </Button>
              </div>
              
              <p className="text-center text-default-500 text-small">
                Don't have an account? <RouteLink to="/register" className="text-primary">Sign up</RouteLink>
              </p>
            </form>
          </CardBody>
        </Card>
      </motion.div>
    </section>
  );
}