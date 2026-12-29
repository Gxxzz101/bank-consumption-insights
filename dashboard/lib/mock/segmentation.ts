import type { SegmentationData } from "@/lib/types";
import { rfmKMeansMock } from "@/lib/mock/rfm-clusters";

export const segmentationMock: SegmentationData = {
  stats: [
    { label: "Total Segments", value: "12", change: "+2 this month", trend: "up" },
    { label: "Active Customers", value: "24,847", change: "+8.2%", trend: "up" },
    { label: "Avg. Segment Value", value: "$12.4K", change: "+3.1%", trend: "up" },
    { label: "At-Risk Segments", value: "3", change: "-1 this week", trend: "down" },
  ],
  segments: [
    { id: "1", name: "Premium Wealth", customers: 2847, avgBalance: "$48,200", growth: "+12.4%", risk: "Low" },
    { id: "2", name: "Growth Potential", customers: 5621, avgBalance: "$18,400", growth: "+8.7%", risk: "Low" },
    { id: "3", name: "Digital First", customers: 8934, avgBalance: "$9,200", growth: "+15.2%", risk: "Medium" },
    { id: "4", name: "At Risk Churn", customers: 1247, avgBalance: "$4,800", growth: "-5.3%", risk: "High" },
    { id: "5", name: "New Acquisitions", customers: 3421, avgBalance: "$2,100", growth: "+22.1%", risk: "Medium" },
    { id: "6", name: "Dormant Accounts", customers: 2777, avgBalance: "$890", growth: "-2.1%", risk: "High" },
  ],
  distribution: [
    { name: "Premium", value: 28, color: "#2d60ff" },
    { name: "Growth", value: 24, color: "#16dbcc" },
    { name: "Digital", value: 22, color: "#ff7b2c" },
    { name: "At Risk", value: 14, color: "#ff4b4b" },
    { name: "Other", value: 12, color: "#718ebf" },
  ],
  rfm: rfmKMeansMock,
};
