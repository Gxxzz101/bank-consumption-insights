import type { PropensityData } from "@/lib/types";

export const propensityMock: PropensityData = {
  summary: [
    { label: "Model Accuracy", value: "94.2%", change: "+1.2%", trend: "up" },
    { label: "High Propensity", value: "1,247", change: "+18%", trend: "up" },
    { label: "Conversion Rate", value: "32.8%", change: "+4.5%", trend: "up" },
    { label: "Revenue Impact", value: "$2.4M", change: "+12%", trend: "up" },
  ],
  scores: [
    { id: "1", customer: "Demo Client A", product: "Premium Credit Card", score: 92, trend: "up", priority: "High" },
    { id: "2", customer: "Demo Client B", product: "Investment Portfolio", score: 88, trend: "up", priority: "High" },
    { id: "3", customer: "Demo Client C", product: "Home Loan", score: 76, trend: "stable", priority: "Medium" },
    { id: "4", customer: "Demo Client D", product: "Savings Plus", score: 71, trend: "down", priority: "Medium" },
    { id: "5", customer: "Demo Client E", product: "Business Account", score: 65, trend: "up", priority: "Low" },
    { id: "6", customer: "Demo Client F", product: "Insurance Bundle", score: 58, trend: "stable", priority: "Low" },
  ],
  modelAccuracy: 94.2,
  recommendations: [
    {
      title: "Target Premium Card Upsell",
      description: "847 customers show 85%+ propensity for premium credit products",
      impact: "+$420K projected revenue",
    },
    {
      title: "Investment Cross-sell Campaign",
      description: "623 growth segment customers ready for investment products",
      impact: "+$280K projected revenue",
    },
    {
      title: "Churn Prevention Alert",
      description: "312 at-risk customers identified for retention offers",
      impact: "Save $150K in churn",
    },
  ],
};
