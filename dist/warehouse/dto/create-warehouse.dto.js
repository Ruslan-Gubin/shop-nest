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
exports.CreateWarehouseDto = void 0;
const class_validator_1 = require("class-validator");
class CreateWarehouseDto {
    name;
    create_user_id;
    description;
    is_active;
    default_warehouse;
    is_public;
    address_name;
    place;
    lng;
    lat;
    entrance;
    flat;
    floor;
    intercom;
}
exports.CreateWarehouseDto = CreateWarehouseDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255, { message: 'Максимум 255 символов' }),
    (0, class_validator_1.MinLength)(2, { message: 'Название должно содержать минимум 2 символа' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Введите название' }),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ message: 'ID пользователя должно быть числом' }),
    (0, class_validator_1.Min)(0, { message: 'Не может быть отрицательным' }),
    __metadata("design:type", Number)
], CreateWarehouseDto.prototype, "create_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Описание должно быть строкой' }),
    (0, class_validator_1.MaxLength)(1000, { message: 'Максимум 1000 символов' }),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'Активен должен быть булевым' }),
    __metadata("design:type", Boolean)
], CreateWarehouseDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'Склад по умолчанию должен быть булевым' }),
    __metadata("design:type", Boolean)
], CreateWarehouseDto.prototype, "default_warehouse", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'Доступ к веб приложению должен быть булевым' }),
    __metadata("design:type", Boolean)
], CreateWarehouseDto.prototype, "is_public", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "address_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "place", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Долгота должна быть числом' }),
    __metadata("design:type", Number)
], CreateWarehouseDto.prototype, "lng", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Широта должна быть числом' }),
    __metadata("design:type", Number)
], CreateWarehouseDto.prototype, "lat", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "entrance", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "flat", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "floor", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateWarehouseDto.prototype, "intercom", void 0);
//# sourceMappingURL=create-warehouse.dto.js.map