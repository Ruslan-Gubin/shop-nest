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
exports.CreateSmsOutboxDto = void 0;
const class_validator_1 = require("class-validator");
class CreateSmsOutboxDto {
    phone;
    code_hash;
    message_text;
    device_id;
}
exports.CreateSmsOutboxDto = CreateSmsOutboxDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{10,15}$/, {
        message: 'Некорректный формат номера телефона',
    }),
    (0, class_validator_1.MaxLength)(15, { message: 'Некорректный формат номера телефона' }),
    (0, class_validator_1.MinLength)(10, { message: 'Некорректный формат номера телефона' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Введите номер телефона' }),
    __metadata("design:type", String)
], CreateSmsOutboxDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Хэш кода обязателен' }),
    __metadata("design:type", String)
], CreateSmsOutboxDto.prototype, "code_hash", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200, { message: 'Максимум 200 символов' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Текст сообщения обязателен' }),
    __metadata("design:type", String)
], CreateSmsOutboxDto.prototype, "message_text", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CreateSmsOutboxDto.prototype, "device_id", void 0);
//# sourceMappingURL=create-sms-outbox.dto.js.map