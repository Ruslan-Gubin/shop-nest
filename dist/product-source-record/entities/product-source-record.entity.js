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
exports.ProductSourceRecord = void 0;
const typeorm_1 = require("typeorm");
let ProductSourceRecord = class ProductSourceRecord {
    id;
    value;
    name;
    code;
    brand_name;
    description;
    country;
    product_type;
    equipment;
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
    price;
    specifications;
    categories;
    createdAt;
    updatedAt;
};
exports.ProductSourceRecord = ProductSourceRecord;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "int", name: "id" }),
    __metadata("design:type", Number)
], ProductSourceRecord.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", unique: true, name: "value" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "value", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "name" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "code" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "brand_name" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "brand_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "description" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "country" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "product_type" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "product_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "equipment" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "equipment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float", nullable: true, default: null, name: "weight" }),
    __metadata("design:type", Object)
], ProductSourceRecord.prototype, "weight", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float", nullable: true, default: null, name: "height" }),
    __metadata("design:type", Object)
], ProductSourceRecord.prototype, "height", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float", nullable: true, default: null, name: "length" }),
    __metadata("design:type", Object)
], ProductSourceRecord.prototype, "length", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float", nullable: true, default: null, name: "width" }),
    __metadata("design:type", Object)
], ProductSourceRecord.prototype, "width", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "seo_title" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "seo_title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "seo_description" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "seo_description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "slug" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "slug", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "og_title" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "og_title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "og_description" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "og_description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "og_type" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "og_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "keywords" }),
    __metadata("design:type", String)
], ProductSourceRecord.prototype, "keywords", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "price" }),
    __metadata("design:type", Object)
], ProductSourceRecord.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "jsonb", default: [], name: "specifications" }),
    __metadata("design:type", Array)
], ProductSourceRecord.prototype, "specifications", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "jsonb", nullable: true, default: null, name: "categories" }),
    __metadata("design:type", Object)
], ProductSourceRecord.prototype, "categories", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }),
    __metadata("design:type", Date)
], ProductSourceRecord.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true, default: null }),
    __metadata("design:type", Object)
], ProductSourceRecord.prototype, "updatedAt", void 0);
exports.ProductSourceRecord = ProductSourceRecord = __decorate([
    (0, typeorm_1.Entity)({ name: "product_source_record" })
], ProductSourceRecord);
//# sourceMappingURL=product-source-record.entity.js.map