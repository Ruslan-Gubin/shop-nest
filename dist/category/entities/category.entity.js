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
exports.Category = void 0;
const user_entity_1 = require("../../users/entities/user.entity");
const typeorm_1 = require("typeorm");
let Category = class Category {
    id;
    parent_id;
    position;
    moderated;
    is_active;
    createdBy;
    created_user_id;
    name;
    description;
    product_count;
    image;
    created_at;
    updated_at;
};
exports.Category = Category;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Category.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: null, nullable: true, name: 'parent_id' }),
    __metadata("design:type", Object)
], Category.prototype, "parent_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'position' }),
    __metadata("design:type", Number)
], Category.prototype, "position", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false, name: 'moderated' }),
    __metadata("design:type", Boolean)
], Category.prototype, "moderated", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true, name: 'is_active' }),
    __metadata("design:type", Boolean)
], Category.prototype, "is_active", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, {
        onDelete: 'SET NULL',
        eager: false,
    }),
    (0, typeorm_1.JoinColumn)({ name: 'created_user_id' }),
    __metadata("design:type", user_entity_1.User)
], Category.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'int',
        nullable: true,
        default: null,
        name: 'created_user_id',
    }),
    __metadata("design:type", Object)
], Category.prototype, "created_user_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'name' }),
    __metadata("design:type", String)
], Category.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'description' }),
    __metadata("design:type", String)
], Category.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'product_count' }),
    __metadata("design:type", Number)
], Category.prototype, "product_count", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'image' }),
    __metadata("design:type", String)
], Category.prototype, "image", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Category.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], Category.prototype, "updated_at", void 0);
exports.Category = Category = __decorate([
    (0, typeorm_1.Entity)(),
    (0, typeorm_1.Unique)(['name', 'parent_id'])
], Category);
//# sourceMappingURL=category.entity.js.map