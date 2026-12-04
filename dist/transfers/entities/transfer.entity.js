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
exports.Transfer = void 0;
const address_entity_1 = require("../../address/entities/address.entity");
const warehouse_entity_1 = require("../../warehouse/entities/warehouse.entity");
const typeorm_1 = require("typeorm");
let Transfer = class Transfer {
    id;
    type;
    status;
    order_id;
    from_warehouse;
    to_warehouse;
    to_address;
    created_at;
    updated_at;
};
exports.Transfer = Transfer;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Transfer.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'transfer', name: 'type' }),
    __metadata("design:type", String)
], Transfer.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'processing', name: 'status' }),
    __metadata("design:type", String)
], Transfer.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true, default: null, name: 'order_id' }),
    __metadata("design:type", Object)
], Transfer.prototype, "order_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => warehouse_entity_1.Warehouse, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'from_warehouse_id' }),
    __metadata("design:type", Object)
], Transfer.prototype, "from_warehouse", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => warehouse_entity_1.Warehouse, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'to_warehouse_id' }),
    __metadata("design:type", Object)
], Transfer.prototype, "to_warehouse", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => address_entity_1.Address, { cascade: true, eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'to_address_id' }),
    __metadata("design:type", Object)
], Transfer.prototype, "to_address", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Transfer.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], Transfer.prototype, "updated_at", void 0);
exports.Transfer = Transfer = __decorate([
    (0, typeorm_1.Entity)()
], Transfer);
//# sourceMappingURL=transfer.entity.js.map