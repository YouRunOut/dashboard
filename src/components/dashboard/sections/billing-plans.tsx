import React from "react";
import { Card, CardBody, Button } from "@heroui/react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

export function BillingPlans() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-5 mt-5">
        <h1 className="text-3xl font-bold text-white">Тарифы и оплата</h1>
      </div>
      
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-white mb-4">Ваш текущий тариф</h2>
        <Card className="bg-[#1E1E1E] border-[#262626] shadow-none">
          <CardBody className="p-5">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-bold text-white">Pro</h3>
                  <span className="bg-[#2DFF93] text-[#111111] px-2 py-1 rounded-full text-xs">Активен</span>
                </div>
                <p className="text-[#FFFFFF4D] mt-1 mb-4">
                  Действует до: <span className="text-white">25 мая 2024</span> · Автопродление включено
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mb-6">
                  <div className="p-3 bg-[#262626] rounded-lg">
                    <div className="flex flex-col gap-1">
                      <span className="text-[#FFFFFF4D] text-sm">Магазинов</span>
                      <div className="flex items-end gap-1">
                        <span className="text-xl text-white font-semibold">2</span>
                        <span className="text-[#FFFFFF4D] text-sm">/ 5</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-[#262626] rounded-lg">
                    <div className="flex flex-col gap-1">
                      <span className="text-[#FFFFFF4D] text-sm">Товаров</span>
                      <div className="flex items-end gap-1">
                        <span className="text-xl text-white font-semibold">132</span>
                        <span className="text-[#FFFFFF4D] text-sm">/ 1000</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-[#262626] rounded-lg">
                    <div className="flex flex-col gap-1">
                      <span className="text-[#FFFFFF4D] text-sm">История</span>
                      <span className="text-xl text-white font-semibold">12 месяцев</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    color="primary"
                    className="bg-[#2DFF93] text-[#111111]"
                  >
                    Продлить
                  </Button>
                  
                  <Button
                    variant="flat"
                    className="bg-[#262626] text-white"
                  >
                    Изменить тариф
                  </Button>
                </div>
              </div>
              
              <div className="text-right">
                <span className="text-3xl font-bold text-white">1 990 ₽</span>
                <p className="text-[#FFFFFF4D] text-sm">в месяц</p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-white mb-4">Доступные тарифы</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Базовый",
              price: "990",
              stores: 1,
              products: 100,
              history: "1 месяц",
              popular: false
            },
            {
              name: "Pro",
              price: "1 990",
              stores: 5,
              products: 1000,
              history: "12 месяцев",
              popular: true
            },
            {
              name: "Бизнес",
              price: "4 990",
              stores: "Без лимита",
              products: "Без лимита",
              history: "24 месяца",
              popular: false
            }
          ].map((plan) => (
            <Card key={plan.name} className={`bg-[#1E1E1E] border-${plan.popular ? '[#2DFF93]' : '[#262626]'} shadow-none`}>
              <CardBody className="p-5">
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#2DFF93] text-[#111111] px-4 py-1 rounded-full text-xs font-medium">
                    Популярный выбор
                  </div>
                )}
                
                <div className="text-center mb-4 mt-2">
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <div className="flex justify-center items-baseline mt-2">
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                    <span className="text-[#FFFFFF4D] ml-1">₽/мес</span>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:check" className="text-[#2DFF93]" />
                    <span className="text-white">{plan.stores} магазин{typeof plan.stores === 'number' && plan.stores !== 1 ? 'ов' : ''}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:check" className="text-[#2DFF93]" />
                    <span className="text-white">{plan.products} товаров</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:check" className="text-[#2DFF93]" />
                    <span className="text-white">История {plan.history}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:check" className="text-[#2DFF93]" />
                    <span className="text-white">Базовая аналитика</span>
                  </div>
                  {(plan.name === "Pro" || plan.name === "Бизнес") && (
                    <div className="flex items-center gap-2">
                      <Icon icon="lucide:check" className="text-[#2DFF93]" />
                      <span className="text-white">Расширенные отчеты</span>
                    </div>
                  )}
                  {plan.name === "Бизнес" && (
                    <div className="flex items-center gap-2">
                      <Icon icon="lucide:check" className="text-[#2DFF93]" />
                      <span className="text-white">API доступ</span>
                    </div>
                  )}
                </div>
                
                <Button
                  color={plan.popular ? "primary" : "default"}
                  className={plan.popular ? "bg-[#2DFF93] text-[#111111] w-full" : "bg-[#262626] text-white w-full"}
                >
                  {plan.popular ? "Продлить" : "Выбрать"}
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
      
      <div>
        <h2 className="text-2xl font-semibold text-white mb-4">История платежей</h2>
        <Card className="bg-[#1E1E1E] border-[#262626] shadow-none">
          <CardBody className="p-5">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="text-left py-3 px-4 border-b border-[#262626] text-[#FFFFFF4D]">Дата</th>
                    <th className="text-left py-3 px-4 border-b border-[#262626] text-[#FFFFFF4D]">Метод оплаты</th>
                    <th className="text-left py-3 px-4 border-b border-[#262626] text-[#FFFFFF4D]">Тариф</th>
                    <th className="text-right py-3 px-4 border-b border-[#262626] text-[#FFFFFF4D]">Сумма</th>
                    <th className="text-right py-3 px-4 border-b border-[#262626] text-[#FFFFFF4D]">Статус</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { date: "25 апр 2023", method: "Visa •••• 4242", plan: "Pro", amount: "1 990 ₽", status: "Оплачено" },
                    { date: "25 мар 2023", method: "Visa •••• 4242", plan: "Pro", amount: "1 990 ₽", status: "Оплачено" },
                    { date: "25 фев 2023", method: "Visa •••• 4242", plan: "Pro", amount: "1 990 ₽", status: "Оплачено" }
                  ].map((payment, index) => (
                    <tr key={index} className={index !== 2 ? "border-b border-[#262626]" : ""}>
                      <td className="py-4 px-4 text-white">{payment.date}</td>
                      <td className="py-4 px-4 text-white">{payment.method}</td>
                      <td className="py-4 px-4 text-white">{payment.plan}</td>
                      <td className="py-4 px-4 text-right text-white">{payment.amount}</td>
                      <td className="py-4 px-4 text-right">
                        <span className="bg-[#262626] text-[#2DFF93] px-2 py-1 rounded-full text-xs">
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
    </motion.div>
  );
}