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
exports.CreatePriceTypeDto = void 0;
const class_validator_1 = require("class-validator");
class CreatePriceTypeDto {
    name;
    description;
    isPublic;
    minQuantity;
    created_user_id;
}
exports.CreatePriceTypeDto = CreatePriceTypeDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50, { message: 'Максимум 50 символов' }),
    (0, class_validator_1.MinLength)(2, {
        message: 'Название типа цены должно содержать минимум 2 символа',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Введите название типа цены' }),
    __metadata("design:type", String)
], CreatePriceTypeDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255, { message: 'Максимум 255 символов' }),
    (0, class_validator_1.MinLength)(2, {
        message: 'Описание типа цены должно содержать минимум 2 символа',
    }),
    __metadata("design:type", String)
], CreatePriceTypeDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreatePriceTypeDto.prototype, "isPublic", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePriceTypeDto.prototype, "minQuantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreatePriceTypeDto.prototype, "created_user_id", void 0);
//# sourceMappingURL=create-price-type.dto.js.map