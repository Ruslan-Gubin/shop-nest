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
exports.UpdateOrderProductDto = exports.ShortageItemDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const create_order_product_dto_1 = require("./create-order-product.dto");
class ShortageItemDto {
    stock_id;
    warehouse_id;
    quantity;
}
exports.ShortageItemDto = ShortageItemDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID остатка должен быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID остатка должен быть положительным' }),
    __metadata("design:type", Number)
], ShortageItemDto.prototype, "stock_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID склада должен быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID склада должен быть положительным' }),
    __metadata("design:type", Number)
], ShortageItemDto.prototype, "warehouse_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Количество должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Количество не может быть отрицательным' }),
    __metadata("design:type", Number)
], ShortageItemDto.prototype, "quantity", void 0);
class UpdateOrderProductDto {
    quantity;
    price;
    reservations;
    transfers;
    shortage_stocks;
}
exports.UpdateOrderProductDto = UpdateOrderProductDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Количество должно быть целым числом' }),
    (0, class_validator_1.Min)(1, { message: 'Количество не может быть меньше 1' }),
    __metadata("design:type", Number)
], UpdateOrderProductDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Цена должна быть целым числом' }),
    (0, class_validator_1.Min)(0, { message: 'Цена не может быть меньше 0' }),
    __metadata("design:type", Number)
], UpdateOrderProductDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Резервации должны быть массивом' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_order_product_dto_1.ReservationItemDto),
    __metadata("design:type", Array)
], UpdateOrderProductDto.prototype, "reservations", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'Трансферы должны быть массивом' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_order_product_dto_1.ReservationItemDto),
    __metadata("design:type", Array)
], UpdateOrderProductDto.prototype, "transfers", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'Дефицит должен быть массивом' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ShortageItemDto),
    __metadata("design:type", Array)
], UpdateOrderProductDto.prototype, "shortage_stocks", void 0);
//# sourceMappingURL=update-order-product.dto.js.map