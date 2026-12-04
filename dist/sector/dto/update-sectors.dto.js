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
exports.UpdateSectorDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateSectorDto {
    id;
    color;
    price;
    min_sum;
    coordinates;
}
exports.UpdateSectorDto = UpdateSectorDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID сектора должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'ID сектора не может быть отрицательным' }),
    __metadata("design:type", Number)
], UpdateSectorDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Цвет должен быть строкой' }),
    (0, class_validator_1.Matches)(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
        message: 'Цвет должен быть в формате #FFFFFF',
    }),
    __metadata("design:type", String)
], UpdateSectorDto.prototype, "color", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Цена доставки должна быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Цена доставки не может быть отрицательной' }),
    __metadata("design:type", Number)
], UpdateSectorDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Минимальная сумма заказа должна быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Минимальная сумма заказа не может быть отрицательной' }),
    __metadata("design:type", Number)
], UpdateSectorDto.prototype, "min_sum", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Координаты должны быть массивом' }),
    (0, class_validator_1.ArrayMinSize)(3, { message: 'Минимум 3 точки для полигона' }),
    (0, class_validator_1.ArrayMaxSize)(5000, { message: 'Максимум 5000 точек' }),
    __metadata("design:type", Array)
], UpdateSectorDto.prototype, "coordinates", void 0);
//# sourceMappingURL=update-sectors.dto.js.map