import React from "react";
import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { Link as RouteLink } from "react-router-dom";

export function CTASection() {
  return (
    <section className="px-4 py-20 bg-primary text-white">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
        <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Join thousands of satisfied customers and transform your business today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            as={RouteLink}
            to="/register"
            size="lg" 
            color="default"
            className="bg-white"
            endContent={<Icon icon="lucide:arrow-right" />}
          >
            Start Free Trial
          </Button>
          <Button 
            size="lg" 
            variant="bordered"
            className="border-white text-white"
          >
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}