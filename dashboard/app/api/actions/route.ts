import { services } from "@/lib/services";
import type { ApiResponse } from "@/lib/types/api";
import type { ActionsData } from "@/lib/types";

export async function GET() {
  const data = services.actions();
  const response: ApiResponse<ActionsData> = {
    data,
    meta: { total: data.actions.length },
  };
  return Response.json(response);
}
