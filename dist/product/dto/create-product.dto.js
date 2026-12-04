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
exports.CreateProductDto = void 0;
const class_validator_1 = require("class-validator");
class CreateProductDto {
    name;
    code;
    category_id;
    description;
    brand_name;
    country;
    product_type;
    equipment;
    weight;
    height;
    length;
    width;
    purchase_price;
    seo_title;
    seo_description;
    slug;
    og_title;
    og_description;
    og_type;
    keywords;
}
exports.CreateProductDto = CreateProductDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Название должно содержать минимум 2 символа" }),
    (0, class_validator_1.IsNotEmpty)({ message: "Введите название" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: "Штрих код должен быть строкой" }),
    (0, class_validator_1.ValidateIf)((payload) => payload.code !== ""),
    (0, class_validator_1.Matches)(/^\d+$/, { message: "Только цифры" }),
    (0, class_validator_1.MaxLength)(14, { message: "Максимум 14 символов" }),
    (0, class_validator_1.MinLength)(8, { message: "Минимум 8 символов" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0, { message: "Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Категория ID должна быть числом" }),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "category_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Бренд должен быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.brand_name !== undefined && o.brand_name !== null && o.brand_name !== ""),
    (0, class_validator_1.MaxLength)(100, { message: "Максимум 100 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "brand_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Страна должна быть строкой" }),
    (0, class_validator_1.MaxLength)(100, { message: "Максимум 100 символов" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Вид товара должен быть строкой" }),
    (0, class_validator_1.MaxLength)(100, { message: "Максимум 100 символов" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "product_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Состав товара должен быть строкой" }),
    (0, class_validator_1.MaxLength)(100, { message: "Максимум 100 символов" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "equipment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Вес должен быть числом" }),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "weight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Высота должна быть числом" }),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "height", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Длина должна быть числом" }),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "length", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((value) => typeof value === "number"),
    (0, class_validator_1.Min)(0, { message: "Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Ширина должна быть числом" }),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "width", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(0, { message: "Не может быть отрицательным" }),
    (0, class_validator_1.IsInt)({ message: "Закупочная цена должна быть числом" }),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "purchase_price", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "SEO заголовок должен быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.seo_title !== undefined && o.seo_title !== null && o.seo_title !== ""),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "seo_title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "SEO описание должно быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.seo_description !== undefined && o.seo_description !== null && o.seo_description !== ""),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "seo_description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Slug должен быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.slug !== undefined && o.slug !== null && o.slug !== ""),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "slug", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "OG заголовок должен быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.og_title !== undefined && o.og_title !== null && o.og_title !== ""),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "og_title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "OG описание должно быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.og_description !== undefined && o.og_description !== null && o.og_description !== ""),
    (0, class_validator_1.MaxLength)(255, { message: "Максимум 255 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "og_description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "OG тип должен быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.og_type !== undefined && o.og_type !== null && o.og_type !== ""),
    (0, class_validator_1.MaxLength)(50, { message: "Максимум 50 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "og_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: "Ключевые слова должны быть строкой" }),
    (0, class_validator_1.ValidateIf)((o) => o.keywords !== undefined && o.keywords !== null && o.keywords !== ""),
    (0, class_validator_1.MaxLength)(500, { message: "Максимум 500 символов" }),
    (0, class_validator_1.MinLength)(2, { message: "Минимум 2 символа" }),
    __metadata("design:type", String)
], CreateProductDto.prototype, "keywords", void 0);
//# sourceMappingURL=create-product.dto.js.map