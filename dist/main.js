"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const path_1 = require("path");
const app_module_1 = require("./app/app.module");
const validationPipe_1 = require("./lib/validationPipe");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix("api");
    app.enableCors();
    app.useStaticAssets((0, path_1.join)(process.cwd(), "uploads"), {
        prefix: "/api/uploads/",
    });
    app.useGlobalPipes(validationPipe_1.validationPipe);
    await app.listen(process.env.PORT ?? 4010, "127.0.0.1");
}
bootstrap().catch((error) => console.log("Error:", error));
//# sourceMappingURL=main.js.map