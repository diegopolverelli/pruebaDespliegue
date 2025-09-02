"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const PORT = process.env.PORT || 3005;
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    await app.listen(PORT);
    common_1.Logger.log(`Server on line en puerto ${PORT}`, `AppModule`);
}
bootstrap();
//# sourceMappingURL=main.js.map