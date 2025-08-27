import React, { useState, useEffect } from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button, Link } from "@heroui/react";
import { Icon } from "@iconify/react";
import { Link as RouteLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Navbar 
      className={`fixed top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
      maxWidth="xl"
    >
      <NavbarBrand>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <Icon icon="lucide:layers" className="text-primary text-2xl" />
          <p className="font-bold text-inherit">MetrixSense</p>
        </motion.div>
      </NavbarBrand>

      {isHomePage && (
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <NavbarItem>
              <Link 
                color="foreground" 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("features");
                }}
              >
                Features
              </Link>
            </NavbarItem>
          </motion.div>
          
          {/* <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <NavbarItem>
              <Link 
                color="foreground" 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("testimonials");
                }}
              >
                Testimonials
              </Link>
            </NavbarItem>
          </motion.div> */}
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <NavbarItem>
              <Link 
                color="foreground" 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("pricing");
                }}
              >
                Pricing
              </Link>
            </NavbarItem>
          </motion.div>
        </NavbarContent>
      )}

      <NavbarContent justify="end">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <NavbarItem className="hidden sm:flex">
            <Button 
              as={RouteLink} 
              to="/login" 
              variant="light"
            >
              Login
            </Button>
          </NavbarItem>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <NavbarItem>
            <Button 
              as={RouteLink}
              to="/register" 
              color="primary" 
              variant="flat"
            >
              Sign Up
            </Button>
          </NavbarItem>
        </motion.div>
      </NavbarContent>
    </Navbar>
  );
}