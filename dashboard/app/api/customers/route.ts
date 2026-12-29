import { services } from "@/lib/services";
import type { ApiResponse } from "@/lib/types/api";
import type { CustomersData } from "@/lib/types";

export async function GET() {
  const data = services.customers();
  const response: ApiResponse<CustomersData> = {
    data,
    meta: { total: data.customers.length },
  };
  return Response.json(response);
}
