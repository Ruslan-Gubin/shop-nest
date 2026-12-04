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
exports.CreatePromotionDto = void 0;
const class_validator_1 = require("class-validator");
class CreatePromotionDto {
    name;
    description;
    percent;
    date_from;
    date_to;
    is_active;
    created_user_id;
}
exports.CreatePromotionDto = CreatePromotionDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100, { message: 'Максимум 100 символов' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Введите название акции' }),
    __metadata("design:type", String)
], CreatePromotionDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500, { message: 'Максимум 500 символов' }),
    __metadata("design:type", String)
], CreatePromotionDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'Процент скидки должен быть целым числом' }),
    (0, class_validator_1.Min)(1, { message: 'Процент скидки не может быть меньше 1' }),
    (0, class_validator_1.Max)(100, { message: 'Процент скидки не может быть больше 100' }),
    __metadata("design:type", Number)
], CreatePromotionDto.prototype, "percent", void 0);
__decorate([
    (0, class_validator_1.IsDateString)({}, { message: 'Введите корректную дату начала' }),
    __metadata("design:type", String)
], CreatePromotionDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsDateString)({}, { message: 'Введите корректную дату окончания' }),
    __metadata("design:type", String)
], CreatePromotionDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreatePromotionDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePromotionDto.prototype, "created_user_id", void 0);
//# sourceMappingURL=create-promotion.dto.js.map