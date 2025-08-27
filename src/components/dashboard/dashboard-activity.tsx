import React from "react";
import { CardBody, CardHeader, Divider, Avatar } from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const activities = [
  {
    user: "Sarah Johnson",
    action: "completed task",
    target: "Website Redesign",
    time: "2 hours ago",
    avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=5"
  },
  {
    user: "Michael Chen",
    action: "commented on",
    target: "Project Proposal",
    time: "4 hours ago",
    avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=10"
  },
  {
    user: "Emma Davis",
    action: "uploaded file",
    target: "Q3 Report.pdf",
    time: "6 hours ago",
    avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=15"
  },
  {
    user: "Alex Wilson",
    action: "created task",
    target: "API Integration",
    time: "8 hours ago",
    avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=20"
  },
  {
    user: "James Miller",
    action: "joined project",
    target: "Mobile App",
    time: "1 day ago",
    avatar: "https://img.heroui.chat/image/avatar?w=200&h=200&u=25"
  }
];

export function DashboardActivity() {
  return (
    <>
      <CardHeader>
        <h3 className="text-lg font-semibold">Recent Activity</h3>
      </CardHeader>
      <Divider />
      <CardBody className="p-0">
        <ul className="divide-y divide-divider">
          {activities.map((activity, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="p-4"
            >
              <div className="flex items-start gap-3">
                <Avatar src={activity.avatar} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-small">
                    <span className="font-semibold">{activity.user}</span>{" "}
                    {activity.action}{" "}
                    <span className="font-medium text-primary">{activity.target}</span>
                  </p>
                  <p className="text-tiny text-default-500 flex items-center gap-1 mt-1">
                    <Icon icon="lucide:clock" size={12} />
                    {activity.time}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </CardBody>
    </>
  );
}