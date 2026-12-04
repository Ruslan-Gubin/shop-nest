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
exports.CreateProductQuestionDto = void 0;
const class_validator_1 = require("class-validator");
class CreateProductQuestionDto {
    product_id;
    create_user_id;
    question;
}
exports.CreateProductQuestionDto = CreateProductQuestionDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID товара должно быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID товара должно быть положительным' }),
    __metadata("design:type", Number)
], CreateProductQuestionDto.prototype, "product_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID пользователя должно быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID пользователя должно быть положительным' }),
    __metadata("design:type", Number)
], CreateProductQuestionDto.prototype, "create_user_id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Вопрос должен быть строкой' }),
    (0, class_validator_1.MinLength)(10, { message: 'Вопрос должен содержать минимум 10 символов' }),
    (0, class_validator_1.MaxLength)(1000, { message: 'Вопрос не может превышать 1000 символов' }),
    __metadata("design:type", String)
], CreateProductQuestionDto.prototype, "question", void 0);
//# sourceMappingURL=create-product-question.dto.js.map