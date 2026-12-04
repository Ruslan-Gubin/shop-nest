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
exports.UpdateProductStockDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateProductStockDto {
    quantity;
    reserved;
    in_stock;
}
exports.UpdateProductStockDto = UpdateProductStockDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Количество должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Количество не может быть отрицательным' }),
    __metadata("design:type", Number)
], UpdateProductStockDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Зарезервированное количество должно быть числом' }),
    (0, class_validator_1.Min)(0, {
        message: 'Зарезервированное количество не может быть отрицательным',
    }),
    __metadata("design:type", Number)
], UpdateProductStockDto.prototype, "reserved", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'В наличии должно быть булевым' }),
    __metadata("design:type", Boolean)
], UpdateProductStockDto.prototype, "in_stock", void 0);
//# sourceMappingURL=update-product-stock.dto.js.map