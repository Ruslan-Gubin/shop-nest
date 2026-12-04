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
exports.CreateTransferDto = void 0;
const class_validator_1 = require("class-validator");
class CreateTransferDto {
    type;
    order_id;
    from_warehouse_id;
    to_warehouse_id;
    address_id;
}
exports.CreateTransferDto = CreateTransferDto;
__decorate([
    (0, class_validator_1.IsEnum)(['transfer', 'delivery'], {
        message: 'Тип перемещения должен быть transfer или delivery',
    }),
    __metadata("design:type", String)
], CreateTransferDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID заказа должно быть числом' }),
    __metadata("design:type", Number)
], CreateTransferDto.prototype, "order_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID склада отправителя должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'ID склада не может быть отрицательным' }),
    __metadata("design:type", Number)
], CreateTransferDto.prototype, "from_warehouse_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID склада получателя должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'ID склада не может быть отрицательным' }),
    __metadata("design:type", Number)
], CreateTransferDto.prototype, "to_warehouse_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID адреса должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'ID адреса не может быть отрицательным' }),
    __metadata("design:type", Number)
], CreateTransferDto.prototype, "address_id", void 0);
//# sourceMappingURL=create-transfer.dto.js.map