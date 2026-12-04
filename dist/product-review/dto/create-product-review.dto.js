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
exports.CreateProductReviewDto = void 0;
const class_validator_1 = require("class-validator");
class CreateProductReviewDto {
    product_id;
    create_user_id;
    rating;
    dignities;
    disadvantages;
    comment;
}
exports.CreateProductReviewDto = CreateProductReviewDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID товара должно быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID товара должно быть положительным' }),
    __metadata("design:type", Number)
], CreateProductReviewDto.prototype, "product_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID пользователя должно быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID пользователя должно быть положительным' }),
    __metadata("design:type", Number)
], CreateProductReviewDto.prototype, "create_user_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Поставьте оценку' }),
    (0, class_validator_1.Min)(1, { message: 'Поставьте оценку' }),
    (0, class_validator_1.Max)(5, { message: 'Оценка от 1 до 5' }),
    __metadata("design:type", Number)
], CreateProductReviewDto.prototype, "rating", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Достоинства должны быть строкой' }),
    (0, class_validator_1.ValidateIf)((o) => o.dignities !== undefined && o.dignities !== null && o.dignities !== ''),
    (0, class_validator_1.MinLength)(10, { message: 'Число символов от 10 до 1000' }),
    (0, class_validator_1.MaxLength)(1000, { message: 'Число символов от 10 до 1000' }),
    __metadata("design:type", String)
], CreateProductReviewDto.prototype, "dignities", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Недостатки должны быть строкой' }),
    (0, class_validator_1.ValidateIf)((o) => o.disadvantages !== undefined &&
        o.disadvantages !== null &&
        o.disadvantages !== ''),
    (0, class_validator_1.MinLength)(10, { message: 'Число символов от 10 до 1000' }),
    (0, class_validator_1.MaxLength)(1000, { message: 'Число символов от 10 до 1000' }),
    __metadata("design:type", String)
], CreateProductReviewDto.prototype, "disadvantages", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Комментарий должен быть строкой' }),
    (0, class_validator_1.ValidateIf)((o) => o.comment !== undefined && o.comment !== null && o.comment !== ''),
    (0, class_validator_1.MinLength)(10, { message: 'Число символов от 10 до 1000' }),
    (0, class_validator_1.MaxLength)(1000, { message: 'Число символов от 10 до 1000' }),
    __metadata("design:type", String)
], CreateProductReviewDto.prototype, "comment", void 0);
//# sourceMappingURL=create-product-review.dto.js.map