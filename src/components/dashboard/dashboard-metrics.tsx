import React from "react";
import { Card, CardBody } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const metrics = [
  { 
    title: "Total Revenue", 
    value: "$24,532", 
    change: "+12.5%", 
    isPositive: true,
    icon: "lucide:dollar-sign",
    color: "primary"
  },
  { 
    title: "Active Users", 
    value: "3,642", 
    change: "+8.2%", 
    isPositive: true,
    icon: "lucide:users",
    color: "success"
  },
  { 
    title: "New Customers", 
    value: "856", 
    change: "+4.3%", 
    isPositive: true,
    icon: "lucide:user-plus",
    color: "secondary"
  },
  { 
    title: "Conversion Rate", 
    value: "3.6%", 
    change: "-0.5%", 
    isPositive: false,
    icon: "lucide:percent",
    color: "warning"
  }
];

export function DashboardMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Card>
            <CardBody className="flex items-center justify-between">
              <div>
                <p className="text-small text-default-500">{metric.title}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-semibold">{metric.value}</h3>
                  <span className={`text-xs ${metric.isPositive ? 'text-success' : 'text-danger'}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <div className={`p-2 rounded-full bg-${metric.color}-100`}>
                <Icon icon={metric.icon} className={`text-${metric.color} text-xl`} />
              </div>
            </CardBody>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}