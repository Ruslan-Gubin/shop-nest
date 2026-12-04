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
exports.PriceType = void 0;
const user_entity_1 = require("../../users/entities/user.entity");
const typeorm_1 = require("typeorm");
let PriceType = class PriceType {
    id;
    isPublic;
    minQuantity;
    createdBy;
    created_user_id;
    name;
    description;
    created_at;
    updated_at;
};
exports.PriceType = PriceType;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], PriceType.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false, name: 'isPublic' }),
    __metadata("design:type", Boolean)
], PriceType.prototype, "isPublic", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true, default: null, name: 'minQuantity' }),
    __metadata("design:type", Number)
], PriceType.prototype, "minQuantity", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, {
        onDelete: 'SET NULL',
        eager: false,
    }),
    (0, typeorm_1.JoinColumn)({ name: 'created_user_id' }),
    __metadata("design:type", user_entity_1.User)
], PriceType.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'int',
        nullable: true,
        default: null,
        name: 'created_user_id',
    }),
    __metadata("design:type", Object)
], PriceType.prototype, "created_user_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'name' }),
    __metadata("design:type", String)
], PriceType.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'description' }),
    __metadata("design:type", String)
], PriceType.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], PriceType.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], PriceType.prototype, "updated_at", void 0);
exports.PriceType = PriceType = __decorate([
    (0, typeorm_1.Entity)()
], PriceType);
//# sourceMappingURL=price-type.entity.js.map