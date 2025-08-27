import React from "react";
import { Card, CardBody } from "@heroui/react";
import { Icon } from "@iconify/react";

const features = [
  {
    title: "Easy Integration",
    description: "Connect with your favorite tools seamlessly",
    icon: "lucide:puzzle",
  },
  {
    title: "Real-time Analytics",
    description: "Get insights instantly with powerful dashboards",
    icon: "lucide:bar-chart",
  },
  {
    title: "Secure by Default",
    description: "Enterprise-grade security out of the box",
    icon: "lucide:shield",
  },
  {
    title: "24/7 Support",
    description: "Our team is here to help you succeed",
    icon: "lucide:headphones",
  },
];

export function FeaturesSection() {
  return (
    <section className="px-4 py-20 bg-background" id="features">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-default-600 max-w-2xl mx-auto">
            Discover the features that make our platform stand out from the competition
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} isHoverable>
              <CardBody className="text-center p-6">
                <Icon icon={feature.icon} className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-default-600">{feature.description}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}