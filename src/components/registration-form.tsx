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

export function RegistrationForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    password: "",
    agreeTerms: true
  });
  const [errors, setErrors] = React.useState({
    fullName: "",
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
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required";
      isValid = false;
    }
    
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
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (!formData.agreeTerms) {
      addToast({
        title: "Terms Required",
        description: "Please agree to the Terms of Service and Privacy Policy",
        variant: "flat",
        color: "warning"
      });
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      
      // Show success toast
      addToast({
        title: "Account Created!",
        description: "Please complete your subscription setup.",
        color: "success"
      });
      
      // Redirect to payment page instead of homepage
      setTimeout(() => {
        navigate("/payment");
      }, 1500);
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
    }, 800);
  };

  // Handle login redirect
  const handleLoginRedirect = (e: React.MouseEvent) => {
    e.preventDefault();
    addToast({
      title: "Login Page",
      description: "This would redirect to the login page",
      color: "primary"
    });
  };

  // Handle terms of service click
  const handleTermsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    addToast({
      title: "Terms of Service",
      description: "This would open the Terms of Service page",
      color: "default"
    });
  };

  // Handle privacy policy click
  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    addToast({
      title: "Privacy Policy",
      description: "This would open the Privacy Policy page",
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
            <h1 className="text-2xl font-bold">Create Your Account</h1>
            <p className="text-default-500">Get started with your free trial</p>
          </CardHeader>
          <Divider />
          <CardBody className="py-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <InputFieldLabel
                  name="fullName"
                  label="Full Name"
                  placeholder="Enter your name"
                  value={formData.fullName}
                  onChange={(value) => setFormData({ ...formData, fullName: value })}
                  errorMessage={errors.fullName}
                  isDisabled={isLoading}
                  required
                  width={0}
                />
                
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
                  placeholder="Create a password"
                  type="password"
                  value={formData.password}
                  onChange={(value) => setFormData({ ...formData, password: value })}
                  errorMessage={errors.password}
                  isDisabled={isLoading}
                  required
                  width={0}
                />
              </div>
              
              <Checkbox 
                name="agreeTerms"
                isSelected={formData.agreeTerms}
                onValueChange={(checked) => setFormData({...formData, agreeTerms: checked})}
              >
                <span className="text-small">
                  I agree to the <a href="#" onClick={handleTermsClick} className="text-primary">Terms of Service</a> and <a href="#" onClick={handlePrivacyClick} className="text-primary">Privacy Policy</a>
                </span>
              </Checkbox>
              
              <Button 
                type="submit" 
                color="primary" 
                fullWidth 
                size="lg"
                isLoading={isLoading}
                isDisabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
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
                Already have an account? <a href="#" onClick={handleLoginRedirect} className="text-primary">Log in</a>
              </p>
            </form>
          </CardBody>
        </Card>
      </motion.div>
    </section>
  );
}