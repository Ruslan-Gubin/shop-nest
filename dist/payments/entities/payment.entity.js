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
exports.Payment = void 0;
const typeorm_1 = require("typeorm");
const order_entity_1 = require("../../orders/entities/order.entity");
let Payment = class Payment {
    id;
    order;
    amount;
    status;
    provider;
    qr_id;
    qr_data;
    qr_psb_id;
    sbp_tran_id;
    error_message;
    paid_at;
    created_at;
    updated_at;
};
exports.Payment = Payment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Payment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => order_entity_1.Order, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'order_id' }),
    __metadata("design:type", order_entity_1.Order)
], Payment.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'amount' }),
    __metadata("design:type", Number)
], Payment.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'pending', name: 'status' }),
    __metadata("design:type", String)
], Payment.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'provider' }),
    __metadata("design:type", String)
], Payment.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'qr_id' }),
    __metadata("design:type", String)
], Payment.prototype, "qr_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'qr_data' }),
    __metadata("design:type", String)
], Payment.prototype, "qr_data", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'qr_psb_id' }),
    __metadata("design:type", String)
], Payment.prototype, "qr_psb_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'sbp_tran_id' }),
    __metadata("design:type", String)
], Payment.prototype, "sbp_tran_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'error_message' }),
    __metadata("design:type", String)
], Payment.prototype, "error_message", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true, default: null, name: 'paid_at' }),
    __metadata("design:type", Object)
], Payment.prototype, "paid_at", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Payment.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], Payment.prototype, "updated_at", void 0);
exports.Payment = Payment = __decorate([
    (0, typeorm_1.Entity)()
], Payment);
//# sourceMappingURL=payment.entity.js.map