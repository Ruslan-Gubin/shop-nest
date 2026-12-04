"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationPipe = void 0;
const common_1 = require("@nestjs/common");
const response_1 = require("../helpers/response");
exports.validationPipe = new common_1.ValidationPipe({
    transform: true,
    exceptionFactory: (validateErrors) => {
        const errors = [];
        let firstErrorMessage = "";
        for (const error of validateErrors) {
            let message = "";
            for (const key in error.constraints) {
                const errorText = error.constraints[key];
                if (typeof errorText === "string" && errorText.length > 0) {
                    message = errorText;
                    if (firstErrorMessage.length === 0) {
                        firstErrorMessage = errorText;
                    }
                    break;
                }
            }
            errors.push({ key: error.property, message });
        }
        throw new common_1.BadRequestException((0, response_1.responseData)(null, "error", errors, firstErrorMessage));
    },
});
//# sourceMappingURL=validationPipe.js.map