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
exports.CreateProductPriceDto = void 0;
const class_validator_1 = require("class-validator");
class CreateProductPriceDto {
    product_id;
    price_type_id;
    price;
}
exports.CreateProductPriceDto = CreateProductPriceDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID товара должен быть числом' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Выберите товар' }),
    __metadata("design:type", Number)
], CreateProductPriceDto.prototype, "product_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID типа цены должен быть числом' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Выберите тип цены' }),
    __metadata("design:type", Number)
], CreateProductPriceDto.prototype, "price_type_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Цена должна быть целым числом' }),
    (0, class_validator_1.Min)(0, { message: 'Цена не может быть меньше 0' }),
    __metadata("design:type", Number)
], CreateProductPriceDto.prototype, "price", void 0);
//# sourceMappingURL=create-product-price.dto.js.map