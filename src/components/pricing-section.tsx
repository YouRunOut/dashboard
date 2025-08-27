import React from "react";
import { Card, CardBody, CardHeader, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { Link as RouteLink } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "29",
    features: ["5 Projects", "10GB Storage", "Basic Support", "Basic Analytics"],
    isPopular: false,
  },
  {
    name: "Pro",
    price: "99",
    features: ["15 Projects", "50GB Storage", "Priority Support", "Advanced Analytics"],
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "299",
    features: ["Unlimited Projects", "1TB Storage", "24/7 Support", "Custom Analytics"],
    isPopular: false,
  },
];

export function PricingSection() {
  return (
    <section className="px-4 py-20 bg-background" id="pricing">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-default-600 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. No hidden fees.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={plan.isPopular ? "border-2 border-primary" : ""}
            >
              <CardHeader className="flex flex-col items-center gap-2 p-6">
                {plan.isPopular && (
                  <div className="px-3 py-1 text-tiny bg-primary text-white rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-default-500">/month</span>
                </div>
              </CardHeader>
              <CardBody className="p-6">
                <ul className="space-y-4 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Icon icon="lucide:check" className="text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  as={RouteLink}
                  to="/register"
                  color={plan.isPopular ? "primary" : "default"}
                  className="w-full"
                  size="lg"
                >
                  Get Started
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}