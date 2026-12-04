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
exports.SetShortageDto = exports.SetShortageItemDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class SetShortageItemDto {
    id;
    quantity;
    warehouse_id;
    stock_id;
}
exports.SetShortageItemDto = SetShortageItemDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID товара заказа должен быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID товара заказа должен быть положительным' }),
    __metadata("design:type", Number)
], SetShortageItemDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Количество должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Количество не может быть отрицательным' }),
    __metadata("design:type", Number)
], SetShortageItemDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID склада должен быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID склада должен быть положительным' }),
    __metadata("design:type", Number)
], SetShortageItemDto.prototype, "warehouse_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID остатка должен быть числом' }),
    (0, class_validator_1.Min)(1, { message: 'ID остатка должен быть положительным' }),
    __metadata("design:type", Number)
], SetShortageItemDto.prototype, "stock_id", void 0);
class SetShortageDto {
    items;
}
exports.SetShortageDto = SetShortageDto;
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Должен быть массив' }),
    (0, class_validator_1.ArrayNotEmpty)({ message: 'Массив не может быть пустым' }),
    (0, class_validator_1.ArrayUnique)((item) => item.stock_id, {
        message: 'Дубли остатков запрещены',
    }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SetShortageItemDto),
    __metadata("design:type", Array)
], SetShortageDto.prototype, "items", void 0);
//# sourceMappingURL=set-shortage.dto.js.map