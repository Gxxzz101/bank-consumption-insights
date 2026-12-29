import {
  Activity,
  LayoutDashboard,
  PieChart,
  Target,
  UserCircle,
  Zap,
} from "lucide-react";

export const navItems = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/segmentation", label: "Segmentation", icon: PieChart },
  { href: "/propensity", label: "Propensity", icon: Activity },
  { href: "/nbo-center", label: "NBO Center", icon: Target },
  { href: "/customer-details", label: "Customer Details", icon: UserCircle },
  { href: "/action-center", label: "Action Center", icon: Zap },
] as const;

export const pageMeta: Record<string, { title: string; subtitle: string }> = {
  "/overview": {
    title: "Overview",
    subtitle: "Welcome back, Demo Analyst G",
  },
  "/segmentation": {
    title: "Customer Segmentation",
    subtitle: "RFM-based K-Means cluster analysis for customer intelligence",
  },
  "/propensity": {
    title: "AI Propensity Analysis",
    subtitle: "AI-powered product propensity scoring",
  },
  "/nbo-center": {
    title: "NBO Center",
    subtitle: "Next Best Offer recommendations",
  },
  "/customer-details": {
    title: "Customer Details",
    subtitle: "Executive customer directory and insights",
  },
  "/action-center": {
    title: "Action Center",
    subtitle: "Manage customer actions and tasks",
  },
};
