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
exports.CartDiscount = void 0;
const user_entity_1 = require("../../users/entities/user.entity");
const typeorm_1 = require("typeorm");
let CartDiscount = class CartDiscount {
    id;
    name;
    min_sum;
    percent;
    apply_to;
    is_active;
    createdBy;
    created_user_id;
    created_at;
    updated_at;
};
exports.CartDiscount = CartDiscount;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], CartDiscount.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'name' }),
    __metadata("design:type", String)
], CartDiscount.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'min_sum' }),
    __metadata("design:type", Number)
], CartDiscount.prototype, "min_sum", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'discount_percent' }),
    __metadata("design:type", Number)
], CartDiscount.prototype, "percent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'apply_to' }),
    __metadata("design:type", String)
], CartDiscount.prototype, "apply_to", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false, name: 'is_active' }),
    __metadata("design:type", Boolean)
], CartDiscount.prototype, "is_active", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, {
        onDelete: 'SET NULL',
        eager: false,
    }),
    (0, typeorm_1.JoinColumn)({ name: 'created_user_id' }),
    __metadata("design:type", user_entity_1.User)
], CartDiscount.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'int',
        nullable: true,
        default: null,
        name: 'created_user_id',
    }),
    __metadata("design:type", Object)
], CartDiscount.prototype, "created_user_id", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        name: 'created_at',
    }),
    __metadata("design:type", Date)
], CartDiscount.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        type: 'timestamp',
        nullable: true,
        default: null,
        name: 'updated_at',
    }),
    __metadata("design:type", Object)
], CartDiscount.prototype, "updated_at", void 0);
exports.CartDiscount = CartDiscount = __decorate([
    (0, typeorm_1.Entity)()
], CartDiscount);
//# sourceMappingURL=cart-discount.entity.js.map