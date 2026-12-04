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
exports.CreatePhotoAndPositionDto = exports.CreatePhotoDto = void 0;
const class_validator_1 = require("class-validator");
class CreatePhotoDto {
    url;
    parent_type;
    parent_id;
}
exports.CreatePhotoDto = CreatePhotoDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Укажите URL изображения' }),
    (0, class_validator_1.Matches)(/^https?:\/\//i, {
        message: 'URL должен начинаться с http:// или https://',
    }),
    __metadata("design:type", String)
], CreatePhotoDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Укажите тип родительской сущности' }),
    __metadata("design:type", String)
], CreatePhotoDto.prototype, "parent_type", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ message: 'ID родительской сущности должен быть числом' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Укажите ID родительской сущности' }),
    __metadata("design:type", Number)
], CreatePhotoDto.prototype, "parent_id", void 0);
class CreatePhotoAndPositionDto extends CreatePhotoDto {
    position;
}
exports.CreatePhotoAndPositionDto = CreatePhotoAndPositionDto;
__decorate([
    (0, class_validator_1.Min)(1, { message: 'Позиция не может быть меньше 1' }),
    (0, class_validator_1.IsInt)({ message: 'Позиция должна быть числом' }),
    __metadata("design:type", Number)
], CreatePhotoAndPositionDto.prototype, "position", void 0);
//# sourceMappingURL=create-photo.dto.js.map