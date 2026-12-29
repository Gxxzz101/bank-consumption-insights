import { services } from "@/lib/services";
import type { ApiResponse } from "@/lib/types/api";
import type { OverviewData } from "@/lib/types";

export async function GET() {
  const response: ApiResponse<OverviewData> = { data: services.overview() };
  return Response.json(response);
}
