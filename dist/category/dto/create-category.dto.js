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
exports.CreateCategoryDto = void 0;
const class_validator_1 = require("class-validator");
class CreateCategoryDto {
    parent_id;
    position;
    name;
    description;
    image;
    created_user_id;
}
exports.CreateCategoryDto = CreateCategoryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0, { message: 'Родительский id не может быть отрицательным' }),
    (0, class_validator_1.IsInt)({ message: 'Родительский id должен быть числом' }),
    __metadata("design:type", Object)
], CreateCategoryDto.prototype, "parent_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0, { message: 'Позиция не может быть отрицательным' }),
    (0, class_validator_1.IsInt)({ message: 'Позиция должна быть числом' }),
    __metadata("design:type", Number)
], CreateCategoryDto.prototype, "position", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50, { message: 'Максимум 50 символов' }),
    (0, class_validator_1.MinLength)(2, {
        message: 'Название категории должно содержать минимум 2 символа',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Введите название категории' }),
    __metadata("design:type", String)
], CreateCategoryDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255, { message: 'Максимум 255 символов' }),
    (0, class_validator_1.MinLength)(2, {
        message: 'Описание категории должно содержать минимум 2 символа',
    }),
    __metadata("design:type", String)
], CreateCategoryDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255, { message: 'Максимум 255 символов' }),
    (0, class_validator_1.MinLength)(2, {
        message: 'Описание категории должно содержать минимум 2 символа',
    }),
    __metadata("design:type", String)
], CreateCategoryDto.prototype, "image", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateCategoryDto.prototype, "created_user_id", void 0);
//# sourceMappingURL=create-category.dto.js.map