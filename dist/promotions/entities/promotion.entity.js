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
exports.Promotion = void 0;
const user_entity_1 = require("../../users/entities/user.entity");
const typeorm_1 = require("typeorm");
let Promotion = class Promotion {
    id;
    name;
    description;
    percent;
    date_from;
    date_to;
    is_active;
    createdBy;
    created_user_id;
    created_at;
    updated_at;
};
exports.Promotion = Promotion;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Promotion.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'name', unique: true }),
    __metadata("design:type", String)
], Promotion.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', default: '', name: 'description' }),
    __metadata("design:type", String)
], Promotion.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'percent' }),
    __metadata("design:type", Number)
], Promotion.prototype, "percent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', name: 'date_from' }),
    __metadata("design:type", Date)
], Promotion.prototype, "date_from", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', name: 'date_to' }),
    __metadata("design:type", Date)
], Promotion.prototype, "date_to", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false, name: 'is_active' }),
    __metadata("design:type", Boolean)
], Promotion.prototype, "is_active", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, {
        onDelete: 'SET NULL',
        eager: false,
    }),
    (0, typeorm_1.JoinColumn)({ name: 'created_user_id' }),
    __metadata("design:type", user_entity_1.User)
], Promotion.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'int',
        nullable: true,
        default: null,
        name: 'created_user_id',
    }),
    __metadata("design:type", Object)
], Promotion.prototype, "created_user_id", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        name: 'created_at',
    }),
    __metadata("design:type", Date)
], Promotion.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        type: 'timestamp',
        nullable: true,
        default: null,
        name: 'updated_at',
    }),
    __metadata("design:type", Object)
], Promotion.prototype, "updated_at", void 0);
exports.Promotion = Promotion = __decorate([
    (0, typeorm_1.Entity)()
], Promotion);
//# sourceMappingURL=promotion.entity.js.map