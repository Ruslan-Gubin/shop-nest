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
exports.CreateReceiptItemDto = void 0;
const class_validator_1 = require("class-validator");
class CreateReceiptItemDto {
    productId;
    name;
    code;
    purchasePrice;
    priceValues;
    stocks;
}
exports.CreateReceiptItemDto = CreateReceiptItemDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID товара должен быть числом' }),
    __metadata("design:type", Object)
], CreateReceiptItemDto.prototype, "productId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Название товара должно быть строкой' }),
    __metadata("design:type", String)
], CreateReceiptItemDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Штрихкод должен быть строкой' }),
    __metadata("design:type", String)
], CreateReceiptItemDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Закупочная цена должна быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Закупочная цена не может быть отрицательной' }),
    __metadata("design:type", Number)
], CreateReceiptItemDto.prototype, "purchasePrice", void 0);
__decorate([
    (0, class_validator_1.IsObject)({ message: 'Цены должны быть объектом' }),
    __metadata("design:type", Object)
], CreateReceiptItemDto.prototype, "priceValues", void 0);
__decorate([
    (0, class_validator_1.IsObject)({ message: 'Остатки должны быть объектом' }),
    __metadata("design:type", Object)
], CreateReceiptItemDto.prototype, "stocks", void 0);
//# sourceMappingURL=create-receipt.dto.js.map