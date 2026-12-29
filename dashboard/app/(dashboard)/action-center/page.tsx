import { ActionCenterView } from "@/components/actions/ActionCenterView";
import { services } from "@/lib/services";

export default async function ActionCenterPage() {
  const data = services.actions();
  return (
    <ActionCenterView stats={data.stats} actions={data.actions} />
  );
}
