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
exports.SaveGeneratedRecordDto = exports.RecordCategories = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class SpecificationItem {
    name;
    value;
}
__decorate([
    (0, class_validator_1.IsString)({ message: "Название характеристики должна быть строкой" }),
    (0, class_validator_1.MinLength)(3, { message: "Минимум 3 символов" }),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    __metadata("design:type", String)
], SpecificationItem.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Значение характеристики должна быть строкой" }),
    (0, class_validator_1.MinLength)(3, { message: "Минимум 3 символов" }),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    __metadata("design:type", String)
], SpecificationItem.prototype, "value", void 0);
class CreateCategoriesItem {
    name;
    parent_id;
}
__decorate([
    (0, class_validator_1.IsString)({ message: "Название категории должна быть строкой" }),
    (0, class_validator_1.MinLength)(3, { message: "Минимум 3 символов для категории" }),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов для категории" }),
    __metadata("design:type", String)
], CreateCategoriesItem.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], CreateCategoriesItem.prototype, "parent_id", void 0);
class RecordCategories {
    category_id;
    create_categories;
}
exports.RecordCategories = RecordCategories;
__decorate([
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], RecordCategories.prototype, "category_id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "Создаваемые категории обязательны быть массивом" }),
    (0, class_validator_1.IsArray)({ message: "Создаваемые категории должны быть массивом" }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CreateCategoriesItem),
    __metadata("design:type", Array)
], RecordCategories.prototype, "create_categories", void 0);
class SaveGeneratedRecordDto {
    value;
    name;
    description;
    code;
    product_type;
    brand_name;
    country;
    equipment;
    price;
    weight;
    height;
    length;
    width;
    seo_title;
    seo_description;
    slug;
    og_title;
    og_description;
    og_type;
    keywords;
    specifications;
    categories;
}
exports.SaveGeneratedRecordDto = SaveGeneratedRecordDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: "Укажите ключ по которому сохранится запись" }),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "value", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: "Укажите штрих-код" }),
    (0, class_validator_1.Matches)(/^\d{8,14}$/, { message: "Некорректный штрих-код" }),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "product_type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "brand_name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "equipment", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], SaveGeneratedRecordDto.prototype, "price", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], SaveGeneratedRecordDto.prototype, "weight", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], SaveGeneratedRecordDto.prototype, "height", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], SaveGeneratedRecordDto.prototype, "length", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], SaveGeneratedRecordDto.prototype, "width", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "seo_title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "seo_description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "slug", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "og_title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "og_description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "og_type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SaveGeneratedRecordDto.prototype, "keywords", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: "Характеристики должны быть массивом" }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SpecificationItem),
    __metadata("design:type", Array)
], SaveGeneratedRecordDto.prototype, "specifications", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_transformer_1.Type)(() => RecordCategories),
    __metadata("design:type", RecordCategories)
], SaveGeneratedRecordDto.prototype, "categories", void 0);
//# sourceMappingURL=save-record.dto.js.map