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
exports.CreatePriceFillDto = void 0;
const class_validator_1 = require("class-validator");
class CreatePriceFillDto {
    price_type_id;
    price_range_id;
    percent;
}
exports.CreatePriceFillDto = CreatePriceFillDto;
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID типа цены должен быть числом' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Выберите тип цены' }),
    __metadata("design:type", Number)
], CreatePriceFillDto.prototype, "price_type_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID диапазона должен быть числом' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Выберите диапазон' }),
    __metadata("design:type", Number)
], CreatePriceFillDto.prototype, "price_range_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Процент наценки должен быть целым числом' }),
    (0, class_validator_1.Min)(0, { message: 'Процент наценки не может быть меньше 0' }),
    (0, class_validator_1.Max)(1000, { message: 'Процент наценки не может быть больше 1000' }),
    __metadata("design:type", Number)
], CreatePriceFillDto.prototype, "percent", void 0);
//# sourceMappingURL=create-price-fill.dto.js.map