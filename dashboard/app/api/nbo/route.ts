import { services } from "@/lib/services";
import type { ApiResponse } from "@/lib/types/api";
import type { NboData } from "@/lib/types";

export async function GET() {
  const response: ApiResponse<NboData> = { data: services.nbo() };
  return Response.json(response);
}
