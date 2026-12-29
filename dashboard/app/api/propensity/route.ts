import { services } from "@/lib/services";
import type { ApiResponse } from "@/lib/types/api";
import type { PropensityData } from "@/lib/types";

export async function GET() {
  const response: ApiResponse<PropensityData> = { data: services.propensity() };
  return Response.json(response);
}
