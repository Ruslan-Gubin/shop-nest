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
exports.ProductStock = void 0;
const typeorm_1 = require("typeorm");
const product_entity_1 = require("../../product/entities/product.entity");
const warehouse_entity_1 = require("../../warehouse/entities/warehouse.entity");
let ProductStock = class ProductStock {
    id;
    warehouse;
    product;
    quantity;
    reserved;
    in_stock;
    created_at;
    updated_at;
};
exports.ProductStock = ProductStock;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], ProductStock.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => warehouse_entity_1.Warehouse, { onDelete: 'SET NULL', eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'warehouse_id' }),
    __metadata("design:type", warehouse_entity_1.Warehouse)
], ProductStock.prototype, "warehouse", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => product_entity_1.Product, { onDelete: 'CASCADE', eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'product_id' }),
    __metadata("design:type", product_entity_1.Product)
], ProductStock.prototype, "product", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'quantity' }),
    __metadata("design:type", Number)
], ProductStock.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'reserved' }),
    __metadata("design:type", Number)
], ProductStock.prototype, "reserved", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false, name: 'in_stock' }),
    __metadata("design:type", Boolean)
], ProductStock.prototype, "in_stock", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], ProductStock.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], ProductStock.prototype, "updated_at", void 0);
exports.ProductStock = ProductStock = __decorate([
    (0, typeorm_1.Entity)()
], ProductStock);
//# sourceMappingURL=product-stock.entity.js.map