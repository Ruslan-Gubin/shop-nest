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
exports.ProductSpecification = void 0;
const typeorm_1 = require("typeorm");
const product_entity_1 = require("../../product/entities/product.entity");
const specification_entity_1 = require("../../specifications/entities/specification.entity");
let ProductSpecification = class ProductSpecification {
    id;
    product;
    product_id;
    specification;
    specification_id;
    value;
    created_at;
    updated_at;
};
exports.ProductSpecification = ProductSpecification;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], ProductSpecification.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => product_entity_1.Product, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'product_id' }),
    __metadata("design:type", product_entity_1.Product)
], ProductSpecification.prototype, "product", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'product_id' }),
    __metadata("design:type", Number)
], ProductSpecification.prototype, "product_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => specification_entity_1.Specification, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'specification_id' }),
    __metadata("design:type", specification_entity_1.Specification)
], ProductSpecification.prototype, "specification", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'specification_id' }),
    __metadata("design:type", Number)
], ProductSpecification.prototype, "specification_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, name: 'value' }),
    __metadata("design:type", String)
], ProductSpecification.prototype, "value", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        name: 'created_at',
    }),
    __metadata("design:type", Date)
], ProductSpecification.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        type: 'timestamp',
        nullable: true,
        default: null,
        name: 'updated_at',
    }),
    __metadata("design:type", Object)
], ProductSpecification.prototype, "updated_at", void 0);
exports.ProductSpecification = ProductSpecification = __decorate([
    (0, typeorm_1.Entity)()
], ProductSpecification);
//# sourceMappingURL=product-specification.entity.js.map