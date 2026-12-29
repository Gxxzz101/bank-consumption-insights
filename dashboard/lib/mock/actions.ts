import type { ActionsData } from "@/lib/types";

export const actionsMock: ActionsData = {
  stats: [
    { label: "Open Actions", value: "24", change: "+6 today", trend: "up" },
    { label: "Completed", value: "156", change: "+12 this week", trend: "up" },
    { label: "Avg. Resolution", value: "2.4 days", change: "-0.3 days", trend: "down" },
    { label: "Success Rate", value: "87%", change: "+2%", trend: "up" },
  ],
  actions: [
    { id: "1", title: "Follow up on Premium Card offer", customer: "Demo Client A", type: "Sales", priority: "High", status: "Open", dueDate: "Feb 1, 2026", assignee: "Demo Analyst G" },
    { id: "2", title: "Review investment portfolio", customer: "Demo Client B", type: "Advisory", priority: "High", status: "In Progress", dueDate: "Feb 2, 2026", assignee: "Demo Analyst G" },
    { id: "3", title: "Retention call scheduled", customer: "Demo Client D", type: "Retention", priority: "High", status: "Open", dueDate: "Jan 31, 2026", assignee: "Demo Analyst I" },
    { id: "4", title: "Home loan pre-approval", customer: "Demo Client C", type: "Lending", priority: "Medium", status: "In Progress", dueDate: "Feb 5, 2026", assignee: "Demo Analyst H" },
    { id: "5", title: "Business account onboarding", customer: "Demo Client E", type: "Onboarding", priority: "Medium", status: "Open", dueDate: "Feb 3, 2026", assignee: "Demo Analyst G" },
    { id: "6", title: "Insurance bundle presentation", customer: "Demo Client F", type: "Sales", priority: "Low", status: "Completed", dueDate: "Jan 28, 2026", assignee: "Demo Analyst J" },
    { id: "7", title: "Quarterly review meeting", customer: "Demo Client A", type: "Advisory", priority: "Medium", status: "Completed", dueDate: "Jan 25, 2026", assignee: "Demo Analyst G" },
    { id: "8", title: "Credit limit increase request", customer: "Demo Client B", type: "Service", priority: "Low", status: "Open", dueDate: "Feb 6, 2026", assignee: "Demo Analyst I" },
  ],
};
