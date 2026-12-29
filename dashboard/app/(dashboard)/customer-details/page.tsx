import { CustomerDetailsView } from "@/components/customers/CustomerDetailsView";
import { services } from "@/lib/services";

export default async function CustomerDetailsPage() {
  const data = services.customers();
  return <CustomerDetailsView customers={data.customers} />;
}
