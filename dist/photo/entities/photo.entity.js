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
exports.Photo = void 0;
const typeorm_1 = require("typeorm");
let Photo = class Photo {
    id;
    url;
    position;
    parent_type;
    parent_id;
    created_at;
    updated_at;
};
exports.Photo = Photo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Photo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'url' }),
    __metadata("design:type", String)
], Photo.prototype, "url", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1, name: 'position' }),
    __metadata("design:type", Number)
], Photo.prototype, "position", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'product', name: 'parent_type' }),
    __metadata("design:type", String)
], Photo.prototype, "parent_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'parent_id' }),
    __metadata("design:type", Number)
], Photo.prototype, "parent_id", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        name: 'created_at',
    }),
    __metadata("design:type", Date)
], Photo.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        type: 'timestamp',
        nullable: true,
        default: null,
        name: 'updated_at',
    }),
    __metadata("design:type", Object)
], Photo.prototype, "updated_at", void 0);
exports.Photo = Photo = __decorate([
    (0, typeorm_1.Entity)({ name: 'photo' }),
    (0, typeorm_1.Index)(['parent_type', 'parent_id'])
], Photo);
//# sourceMappingURL=photo.entity.js.map