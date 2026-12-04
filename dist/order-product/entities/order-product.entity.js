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
exports.OrderProduct = void 0;
const typeorm_1 = require("typeorm");
const order_entity_1 = require("../../orders/entities/order.entity");
let OrderProduct = class OrderProduct {
    id;
    product_id;
    order;
    order_id;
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
    quantity;
    price;
    reservations;
    transfers;
    shortage_stocks;
    created_at;
    updated_at;
};
exports.OrderProduct = OrderProduct;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: "int", name: "id" }),
    __metadata("design:type", Number)
], OrderProduct.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", default: 0, name: "product_id" }),
    __metadata("design:type", Number)
], OrderProduct.prototype, "product_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => order_entity_1.Order, { onDelete: "CASCADE" }),
    (0, typeorm_1.JoinColumn)({ name: "order_id" }),
    __metadata("design:type", order_entity_1.Order)
], OrderProduct.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", name: "order_id" }),
    __metadata("design:type", Number)
], OrderProduct.prototype, "order_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "name" }),
    __metadata("design:type", String)
], OrderProduct.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "code" }),
    __metadata("design:type", String)
], OrderProduct.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "brand_name" }),
    __metadata("design:type", String)
], OrderProduct.prototype, "brand_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "category_id" }),
    __metadata("design:type", Object)
], OrderProduct.prototype, "category_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "description" }),
    __metadata("design:type", String)
], OrderProduct.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "country" }),
    __metadata("design:type", String)
], OrderProduct.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "product_type" }),
    __metadata("design:type", String)
], OrderProduct.prototype, "product_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", default: "", name: "equipment" }),
    __metadata("design:type", String)
], OrderProduct.prototype, "equipment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "weight" }),
    __metadata("design:type", Object)
], OrderProduct.prototype, "weight", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "height" }),
    __metadata("design:type", Object)
], OrderProduct.prototype, "height", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "length" }),
    __metadata("design:type", Object)
], OrderProduct.prototype, "length", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true, default: null, name: "width" }),
    __metadata("design:type", Object)
], OrderProduct.prototype, "width", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", default: 1, name: "quantity" }),
    __metadata("design:type", Number)
], OrderProduct.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", default: 0, name: "price" }),
    __metadata("design:type", Number)
], OrderProduct.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "jsonb", default: [], name: "reservations" }),
    __metadata("design:type", Array)
], OrderProduct.prototype, "reservations", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "jsonb", default: [], name: "transfers" }),
    __metadata("design:type", Array)
], OrderProduct.prototype, "transfers", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "jsonb", default: [], name: "shortage_stocks" }),
    __metadata("design:type", Array)
], OrderProduct.prototype, "shortage_stocks", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }),
    __metadata("design:type", Date)
], OrderProduct.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: "timestamp", nullable: true, default: null }),
    __metadata("design:type", Object)
], OrderProduct.prototype, "updated_at", void 0);
exports.OrderProduct = OrderProduct = __decorate([
    (0, typeorm_1.Entity)()
], OrderProduct);
//# sourceMappingURL=order-product.entity.js.map