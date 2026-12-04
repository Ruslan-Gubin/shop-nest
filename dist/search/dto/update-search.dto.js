"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSearchDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateSearchDto {
    text;
    result_count;
}
exports.UpdateSearchDto = UpdateSearchDto;
__decorate([
    (0, class_validator_1.IsString)({ message: 'Текст запроса должен быть строкой' }),
    (0, class_validator_1.MinLength)(1, { message: 'Текст запроса не может быть пустым' }),
    (0, class_validator_1.MaxLength)(255, { message: 'Текст запроса не может превышать 255 символов' }),
    __metadata("design:type", String)
], UpdateSearchDto.prototype, "text", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Количество результатов должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Количество результатов не может быть отрицательным' }),
    __metadata("design:type", Number)
], UpdateSearchDto.prototype, "result_count", void 0);
//# sourceMappingURL=update-search.dto.js.map