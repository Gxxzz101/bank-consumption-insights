import type { OverviewData } from "@/lib/types";

export const overviewMock: OverviewData = {
  cards: [
    {
      id: "1",
      balance: 5756,
      holder: "Demo Analyst G",
      validThru: "12/26",
      number: "DEMO **** **** ****",
      variant: "primary",
    },
    {
      id: "2",
      balance: 12420,
      holder: "Demo Analyst G",
      validThru: "09/25",
      number: "DEMO **** **** ****",
      variant: "secondary",
    },
  ],
  transactions: [
    {
      id: "1",
      title: "Deposit from my Card",
      date: "28 January 2021",
      amount: -850,
      iconColor: "#ffbb38",
    },
    {
      id: "2",
      title: "Deposit Paypal",
      date: "25 January 2021",
      amount: 2500,
      iconColor: "#396aff",
    },
    {
      id: "3",
      title: "Jemi Wilson",
      date: "21 January 2021",
      amount: 5400,
      iconColor: "#16dbcc",
    },
  ],
  weeklyActivity: [
    { day: "Sat", deposit: 120, withdraw: 80 },
    { day: "Sun", deposit: 90, withdraw: 60 },
    { day: "Mon", deposit: 180, withdraw: 120 },
    { day: "Tue", deposit: 150, withdraw: 100 },
    { day: "Wed", deposit: 200, withdraw: 140 },
    { day: "Thu", deposit: 170, withdraw: 110 },
    { day: "Fri", deposit: 190, withdraw: 130 },
  ],
  expenseStats: [
    { name: "Entertainment", value: 30, color: "#2d60ff" },
    { name: "Bill Expense", value: 15, color: "#1a1f71" },
    { name: "Investment", value: 20, color: "#ff7b2c" },
    { name: "Others", value: 35, color: "#16dbcc" },
  ],
  transferContacts: [
    { id: "1", name: "Demo Analyst H", role: "CEO", avatar: "" },
    { id: "2", name: "Demo Analyst I", role: "Director", avatar: "" },
    { id: "3", name: "Demo Analyst J", role: "Designer", avatar: "" },
  ],
  balanceHistory: [
    { month: "Jul", balance: 200 },
    { month: "Aug", balance: 350 },
    { month: "Sep", balance: 280 },
    { month: "Oct", balance: 420 },
    { month: "Nov", balance: 500 },
    { month: "Dec", balance: 620 },
    { month: "Jan", balance: 750 },
  ],
};
