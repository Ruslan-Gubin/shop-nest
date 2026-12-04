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
exports.Product = void 0;
const product_price_entity_1 = require("../../product-price/entities/product-price.entity");
const product_stock_entity_1 = require("../../product-stock/entities/product-stock.entity");
const typeorm_1 = require("typeorm");
let Product = class Product {
    id;
    name;
    code;
    brand_name;
    category_id;
    description;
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
    available;
    accounting;
    price_list;
    views;
    rating;
    review_count;
    stocks;
    prices;
    photos;
    created_at;
    updated_at;
};
exports.Product = Product;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "int", name: "id" }),
    __metadata("design:type", Number)
], Product.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "name" }),
    __metadata("design:type", String)
], Product.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "code" }),
    __metadata("design:type", String)
], Product.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "brand_name" }),
    __metadata("design:type", String)
], Product.prototype, "brand_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "category_id" }),
    __metadata("design:type", Object)
], Product.prototype, "category_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "description" }),
    __metadata("design:type", String)
], Product.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "country" }),
    __metadata("design:type", String)
], Product.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "product_type" }),
    __metadata("design:type", String)
], Product.prototype, "product_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "equipment" }),
    __metadata("design:type", String)
], Product.prototype, "equipment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "weight" }),
    __metadata("design:type", Object)
], Product.prototype, "weight", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "height" }),
    __metadata("design:type", Object)
], Product.prototype, "height", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "length" }),
    __metadata("design:type", Object)
], Product.prototype, "length", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "width" }),
    __metadata("design:type", Object)
], Product.prototype, "width", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "int",
        nullable: true,
        default: null,
        name: "purchase_price",
    }),
    __metadata("design:type", Number)
], Product.prototype, "purchase_price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "seo_title" }),
    __metadata("design:type", String)
], Product.prototype, "seo_title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "seo_description" }),
    __metadata("design:type", String)
], Product.prototype, "seo_description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "slug" }),
    __metadata("design:type", String)
], Product.prototype, "slug", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "og_title" }),
    __metadata("design:type", String)
], Product.prototype, "og_title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "og_description" }),
    __metadata("design:type", String)
], Product.prototype, "og_description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "og_type" }),
    __metadata("design:type", String)
], Product.prototype, "og_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "keywords" }),
    __metadata("design:type", String)
], Product.prototype, "keywords", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", default: 0, name: "available" }),
    __metadata("design:type", Number)
], Product.prototype, "available", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "boolean", default: false, name: "accounting" }),
    __metadata("design:type", Boolean)
], Product.prototype, "accounting", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "jsonb", default: [], name: "price_list" }),
    __metadata("design:type", Array)
], Product.prototype, "price_list", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", default: 0, name: "views" }),
    __metadata("design:type", Number)
], Product.prototype, "views", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "float", default: 0, name: "rating" }),
    __metadata("design:type", Number)
], Product.prototype, "rating", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", default: 0, name: "review_count" }),
    __metadata("design:type", Number)
], Product.prototype, "review_count", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => product_stock_entity_1.ProductStock, (productStock) => productStock.product),
    __metadata("design:type", Array)
], Product.prototype, "stocks", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => product_price_entity_1.ProductPrice, (productPrice) => productPrice.product),
    __metadata("design:type", Array)
], Product.prototype, "prices", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }),
    __metadata("design:type", Date)
], Product.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true, default: null }),
    __metadata("design:type", Object)
], Product.prototype, "updated_at", void 0);
exports.Product = Product = __decorate([
    (0, typeorm_1.Entity)()
], Product);
//# sourceMappingURL=product.entity.js.map