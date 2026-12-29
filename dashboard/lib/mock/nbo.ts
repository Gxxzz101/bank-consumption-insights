import type { NboData } from "@/lib/types";

export const nboMock: NboData = {
  stats: [
    { label: "Active Offers", value: "156", change: "+24 today", trend: "up" },
    { label: "Conversion Rate", value: "28.4%", change: "+3.2%", trend: "up" },
    { label: "Revenue Generated", value: "$1.8M", change: "+15%", trend: "up" },
    { label: "Pending Actions", value: "42", change: "-8", trend: "down" },
  ],
  offers: [
    { id: "1", customer: "Demo Client A", product: "Premium Credit Card", propensity: 92, expectedValue: "$4,200", channel: "Email", status: "Active" },
    { id: "2", customer: "Demo Client B", product: "Investment Portfolio", propensity: 88, expectedValue: "$12,500", channel: "Phone", status: "Pending" },
    { id: "3", customer: "Demo Client C", product: "Home Loan Refinance", propensity: 76, expectedValue: "$8,900", channel: "In-App", status: "Active" },
    { id: "4", customer: "Demo Client D", product: "Savings Plus", propensity: 71, expectedValue: "$1,200", channel: "SMS", status: "Completed" },
    { id: "5", customer: "Demo Client E", product: "Business Account", propensity: 65, expectedValue: "$6,800", channel: "Email", status: "Pending" },
    { id: "6", customer: "Demo Client F", product: "Insurance Bundle", propensity: 58, expectedValue: "$2,400", channel: "Phone", status: "Active" },
  ],
  topProducts: [
    { name: "Premium Credit Card", count: 48 },
    { name: "Investment Portfolio", count: 36 },
    { name: "Home Loan", count: 28 },
    { name: "Savings Plus", count: 24 },
    { name: "Insurance Bundle", count: 20 },
  ],
};
