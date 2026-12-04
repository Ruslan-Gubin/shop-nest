import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import { join } from "path";
import { AppModule } from "./app/app.module";
import { validationPipe } from "./lib/validationPipe";

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.setGlobalPrefix("api");
  app.enableCors();

  app.useStaticAssets(join(process.cwd(), "uploads"), {
    prefix: "/api/uploads/",
  });

  app.useGlobalPipes(validationPipe);

  await app.listen(process.env.PORT ?? 4010, "127.0.0.1");
}

bootstrap().catch((error) => console.log("Error:", error));
