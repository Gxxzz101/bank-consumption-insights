import { services } from "@/lib/services";
import type { ApiResponse } from "@/lib/types/api";
import type { SegmentationData } from "@/lib/types";

export async function GET() {
  const response: ApiResponse<SegmentationData> = {
    data: services.segmentation(),
  };
  return Response.json(response);
}
