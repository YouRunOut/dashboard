import React from "react";
import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { Link as RouteLink } from "react-router-dom";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative flex items-center justify-center min-h-screen px-4 py-20 overflow-hidden bg-gradient-to-b from-primary-50 to-background pt-24">
      <div className="container relative z-10 flex flex-col items-center max-w-6xl gap-8 mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          Transform Your Ideas Into
          <span className="text-primary"> Reality</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-xl text-default-600"
        >
          Empower your business with our cutting-edge platform. Build, launch, and scale your
          projects faster than ever before.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button 
            as={RouteLink}
            to="/register"
            size="lg" 
            color="primary"
            endContent={<Icon icon="lucide:arrow-right" />}
          >
            Get Started
          </Button>
          
          {/* <Button 
            size="lg" 
            variant="bordered"
            startContent={<Icon icon="lucide:play-circle" />}
          >
            Watch Demo
          </Button> */}
        </motion.div>
      </div>
    </section>
  );
}