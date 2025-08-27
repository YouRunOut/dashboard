import React from "react";
import { Card, CardBody, Avatar } from "@heroui/react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO at TechCorp",
    content: "This platform has revolutionized how we handle our projects. Highly recommended!",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Michael Chen",
    role: "Lead Developer",
    content: "The best development platform I've used in my 10 years of experience.",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    name: "Emma Davis",
    role: "Product Manager",
    content: "Incredible features and amazing support team. Worth every penny!",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
];

export function TestimonialsSection() {
  return (
    <section className="px-4 py-20 bg-default-50" id="testimonials">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-default-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-background">
              <CardBody className="p-6">
                <p className="mb-6 text-default-600">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <Avatar src={testimonial.avatar} size="lg" />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-small text-default-500">{testimonial.role}</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}