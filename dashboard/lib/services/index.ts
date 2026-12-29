import { actionsMock } from "@/lib/mock/actions";
import { customersMock } from "@/lib/mock/customers";
import { nboMock } from "@/lib/mock/nbo";
import { overviewMock } from "@/lib/mock/overview";
import { propensityMock } from "@/lib/mock/propensity";
import { segmentationMock } from "@/lib/mock/segmentation";

export const services = {
  overview: () => overviewMock,
  segmentation: () => segmentationMock,
  propensity: () => propensityMock,
  nbo: () => nboMock,
  customers: () => customersMock,
  actions: () => actionsMock,
};
