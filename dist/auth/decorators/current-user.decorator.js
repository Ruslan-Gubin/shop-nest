"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentUser = void 0;
const common_1 = require("@nestjs/common");
exports.CurrentUser = (0, common_1.createParamDecorator)((data, context) => {
    const req = context
        .switchToHttp()
        .getRequest();
    return !data ? (req.user ?? null) : (req.user?.[data] ?? null);
});
//# sourceMappingURL=current-user.decorator.js.map