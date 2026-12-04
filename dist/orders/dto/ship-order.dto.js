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
exports.ShipOrderDto = exports.ShipReservationItemDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const create_order_product_dto_1 = require("../../order-product/dto/create-order-product.dto");
const create_transfer_dto_1 = require("../../transfers/dto/create-transfer.dto");
class ShipReservationItemDto {
    id;
    reservations;
}
exports.ShipReservationItemDto = ShipReservationItemDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID товара заказа должно быть числом' }),
    __metadata("design:type", Number)
], ShipReservationItemDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Резервации должны быть массивом' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_order_product_dto_1.ReservationItemDto),
    __metadata("design:type", Array)
], ShipReservationItemDto.prototype, "reservations", void 0);
class ShipOrderDto {
    transfers;
    reservations;
}
exports.ShipOrderDto = ShipOrderDto;
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Перемещения должны быть массивом' }),
    (0, class_validator_1.ArrayMinSize)(1, { message: 'Должно быть хотя бы одно перемещение' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => create_transfer_dto_1.CreateTransferDto),
    __metadata("design:type", Array)
], ShipOrderDto.prototype, "transfers", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Резервации должны быть массивом' }),
    (0, class_validator_1.ArrayMinSize)(1, { message: 'Должна быть хотя бы одна резервация' }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ShipReservationItemDto),
    __metadata("design:type", Array)
], ShipOrderDto.prototype, "reservations", void 0);
//# sourceMappingURL=ship-order.dto.js.map