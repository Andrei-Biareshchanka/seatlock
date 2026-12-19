import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags, type SchemaObject } from "@nestjs/swagger";
import {
  healthResponseJsonSchema,
  healthResponseSchema,
  type HealthResponse,
} from "@seatlock/shared";

@ApiTags("health")
@Controller("health")
export class HealthController {
  @Get()
  @ApiOkResponse({ schema: healthResponseJsonSchema as SchemaObject })
  getHealth(): HealthResponse {
    return healthResponseSchema.parse({
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  }
}
