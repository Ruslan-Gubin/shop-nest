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
exports.Order = void 0;
const address_entity_1 = require("../../address/entities/address.entity");
const warehouse_entity_1 = require("../../warehouse/entities/warehouse.entity");
const typeorm_1 = require("typeorm");
let Order = class Order {
    id;
    address;
    create_user_id;
    order_number;
    comment;
    status;
    rejected_reason;
    phone;
    phoneCode;
    recipient_name;
    payment_method;
    method_receipt;
    delivery_price;
    warehouse;
    date_from;
    date_to;
    discount_quantity;
    discount_name;
    discount_percent;
    discount_total;
    subtotal;
    total;
    created_at;
    updated_at;
};
exports.Order = Order;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Order.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => address_entity_1.Address, { cascade: true, eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'address_id' }),
    __metadata("design:type", Object)
], Order.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'create_user_id' }),
    __metadata("design:type", Number)
], Order.prototype, "create_user_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'order_number' }),
    __metadata("design:type", String)
], Order.prototype, "order_number", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'comment' }),
    __metadata("design:type", String)
], Order.prototype, "comment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'new', name: 'status' }),
    __metadata("design:type", String)
], Order.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'rejected_reason' }),
    __metadata("design:type", String)
], Order.prototype, "rejected_reason", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'phone' }),
    __metadata("design:type", String)
], Order.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'phone_code' }),
    __metadata("design:type", String)
], Order.prototype, "phoneCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'recipient_name' }),
    __metadata("design:type", String)
], Order.prototype, "recipient_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'cash', name: 'payment_method' }),
    __metadata("design:type", String)
], Order.prototype, "payment_method", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'pickup', name: 'method_receipt' }),
    __metadata("design:type", String)
], Order.prototype, "method_receipt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'delivery_price' }),
    __metadata("design:type", Number)
], Order.prototype, "delivery_price", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => warehouse_entity_1.Warehouse, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'warehouse_id' }),
    __metadata("design:type", Object)
], Order.prototype, "warehouse", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true, name: 'date_from' }),
    __metadata("design:type", Object)
], Order.prototype, "date_from", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true, name: 'date_to' }),
    __metadata("design:type", Object)
], Order.prototype, "date_to", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'discount_quantity' }),
    __metadata("design:type", Number)
], Order.prototype, "discount_quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'discount_name' }),
    __metadata("design:type", String)
], Order.prototype, "discount_name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'discount_percent' }),
    __metadata("design:type", Number)
], Order.prototype, "discount_percent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'discount_total' }),
    __metadata("design:type", Number)
], Order.prototype, "discount_total", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'subtotal' }),
    __metadata("design:type", Number)
], Order.prototype, "subtotal", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'total' }),
    __metadata("design:type", Number)
], Order.prototype, "total", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Order.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], Order.prototype, "updated_at", void 0);
exports.Order = Order = __decorate([
    (0, typeorm_1.Entity)()
], Order);
//# sourceMappingURL=order.entity.js.map