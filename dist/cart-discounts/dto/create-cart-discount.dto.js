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
exports.CreateCartDiscountDto = void 0;
const class_validator_1 = require("class-validator");
class CreateCartDiscountDto {
    name;
    min_sum;
    percent;
    apply_to;
    is_active;
    created_user_id;
}
exports.CreateCartDiscountDto = CreateCartDiscountDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100, { message: 'Максимум 100 символов' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Введите название скидки' }),
    __metadata("design:type", String)
], CreateCartDiscountDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Минимальная сумма должна быть целым числом' }),
    (0, class_validator_1.Min)(0, { message: 'Минимальная сумма не может быть меньше 0' }),
    __metadata("design:type", Number)
], CreateCartDiscountDto.prototype, "min_sum", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'Процент скидки должен быть целым числом' }),
    (0, class_validator_1.Min)(1, { message: 'Процент скидки не может быть меньше 1' }),
    (0, class_validator_1.Max)(100, { message: 'Процент скидки не может быть больше 100' }),
    __metadata("design:type", Number)
], CreateCartDiscountDto.prototype, "percent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50, { message: 'Максимум 50 символов' }),
    __metadata("design:type", String)
], CreateCartDiscountDto.prototype, "apply_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateCartDiscountDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateCartDiscountDto.prototype, "created_user_id", void 0);
//# sourceMappingURL=create-cart-discount.dto.js.map