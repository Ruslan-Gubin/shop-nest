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
exports.Sector = void 0;
const typeorm_1 = require("typeorm");
const warehouse_entity_1 = require("../../warehouse/entities/warehouse.entity");
let Sector = class Sector {
    id;
    warehouse;
    color;
    price;
    min_sum;
    coordinates;
    created_at;
    updated_at;
};
exports.Sector = Sector;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Sector.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => warehouse_entity_1.Warehouse, { onDelete: 'CASCADE', eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'warehouse_id' }),
    __metadata("design:type", warehouse_entity_1.Warehouse)
], Sector.prototype, "warehouse", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: '', name: 'color' }),
    __metadata("design:type", String)
], Sector.prototype, "color", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'price' }),
    __metadata("design:type", Number)
], Sector.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'min_sum' }),
    __metadata("design:type", Number)
], Sector.prototype, "min_sum", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', default: [], name: 'coordinates' }),
    __metadata("design:type", Array)
], Sector.prototype, "coordinates", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Sector.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], Sector.prototype, "updated_at", void 0);
exports.Sector = Sector = __decorate([
    (0, typeorm_1.Entity)()
], Sector);
//# sourceMappingURL=sector.entity.js.map