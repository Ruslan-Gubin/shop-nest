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
exports.CreateUserDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateUserDto {
    name;
    email;
    password;
    phone;
    role;
    refresh;
}
exports.CreateUserDto = CreateUserDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.ValidateIf)((_, value) => typeof value === "string" && value.length > 0),
    (0, class_validator_1.MaxLength)(50, { message: "Максимум 50 символов" }),
    (0, class_validator_1.MinLength)(3, { message: "Имя должно содержать минимум 3 символа" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.ValidateIf)((_, value) => typeof value === "string" && value.length > 0),
    (0, class_validator_1.IsEmail)({}, { message: "Некорректный формат почты" }),
    (0, class_transformer_1.Transform)(({ value }) => typeof value === "string" && value.length > 0 ? value : null),
    __metadata("design:type", Object)
], CreateUserDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50, { message: "Пароль не должен превышать 50 символов" }),
    (0, class_validator_1.MinLength)(6, { message: "Пароль должен быть не менее 6 символов" }),
    (0, class_validator_1.IsNotEmpty)({ message: "Введите пароль" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(\+?\d{1,3})?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}|\d{10,15}$/, {
        message: "Некорректный формат номера телефона",
    }),
    (0, class_validator_1.MaxLength)(25, { message: "Некорректный формат номера телефона" }),
    (0, class_validator_1.MinLength)(8, { message: "Телефон должно содержать минимум 8 символов" }),
    (0, class_validator_1.IsNotEmpty)({ message: "Введите номер телефона" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20, { message: "Максимум 20 символов" }),
    (0, class_validator_1.MinLength)(3, { message: "Роль должно содержать минимум 3 символа" }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "role", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateUserDto.prototype, "refresh", void 0);
//# sourceMappingURL=create-user.dto.js.map