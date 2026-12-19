import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import "reflect-metadata";

import { AppModule } from "./app.module";

const API_PORT = 4000;
const logger = new Logger("Bootstrap");

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  await app.listen(API_PORT);
  logger.log(`API is listening on http://localhost:${API_PORT}`);
}

void bootstrap();
