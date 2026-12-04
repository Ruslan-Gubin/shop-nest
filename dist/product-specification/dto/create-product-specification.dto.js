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
exports.CreateProductSpecificationDto = void 0;
const class_validator_1 = require("class-validator");
class CreateProductSpecificationDto {
    product_id;
    specification_id;
    value;
}
exports.CreateProductSpecificationDto = CreateProductSpecificationDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Укажите ID товара' }),
    __metadata("design:type", Number)
], CreateProductSpecificationDto.prototype, "product_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Укажите ID характеристики' }),
    __metadata("design:type", Number)
], CreateProductSpecificationDto.prototype, "specification_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255, { message: 'Максимум 255 символов' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Введите значение характеристики' }),
    __metadata("design:type", String)
], CreateProductSpecificationDto.prototype, "value", void 0);
//# sourceMappingURL=create-product-specification.dto.js.map