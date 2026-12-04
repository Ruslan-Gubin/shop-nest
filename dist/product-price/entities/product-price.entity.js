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
exports.ProductPrice = void 0;
const typeorm_1 = require("typeorm");
const product_entity_1 = require("../../product/entities/product.entity");
const price_type_entity_1 = require("../../price-type/entities/price-type.entity");
let ProductPrice = class ProductPrice {
    id;
    product;
    product_id;
    price_type;
    price_type_id;
    price;
    created_at;
    updated_at;
};
exports.ProductPrice = ProductPrice;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], ProductPrice.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => product_entity_1.Product, { onDelete: 'CASCADE', eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'product_id' }),
    __metadata("design:type", product_entity_1.Product)
], ProductPrice.prototype, "product", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'product_id' }),
    __metadata("design:type", Number)
], ProductPrice.prototype, "product_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => price_type_entity_1.PriceType, { onDelete: 'CASCADE', eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'price_type_id' }),
    __metadata("design:type", price_type_entity_1.PriceType)
], ProductPrice.prototype, "price_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'price_type_id' }),
    __metadata("design:type", Number)
], ProductPrice.prototype, "price_type_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'price' }),
    __metadata("design:type", Number)
], ProductPrice.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        name: 'created_at',
    }),
    __metadata("design:type", Date)
], ProductPrice.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        type: 'timestamp',
        nullable: true,
        default: null,
        name: 'updated_at',
    }),
    __metadata("design:type", Object)
], ProductPrice.prototype, "updated_at", void 0);
exports.ProductPrice = ProductPrice = __decorate([
    (0, typeorm_1.Entity)()
], ProductPrice);
//# sourceMappingURL=product-price.entity.js.map