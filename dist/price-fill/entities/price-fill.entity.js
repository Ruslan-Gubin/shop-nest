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
exports.PriceFill = void 0;
const typeorm_1 = require("typeorm");
const price_type_entity_1 = require("../../price-type/entities/price-type.entity");
const price_range_entity_1 = require("../../price-range/entities/price-range.entity");
let PriceFill = class PriceFill {
    id;
    price_type;
    price_type_id;
    price_range;
    price_range_id;
    percent;
    created_at;
    updated_at;
};
exports.PriceFill = PriceFill;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], PriceFill.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => price_type_entity_1.PriceType, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'price_type_id' }),
    __metadata("design:type", price_type_entity_1.PriceType)
], PriceFill.prototype, "price_type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'price_type_id' }),
    __metadata("design:type", Number)
], PriceFill.prototype, "price_type_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => price_range_entity_1.PriceRange, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'price_range_id' }),
    __metadata("design:type", price_range_entity_1.PriceRange)
], PriceFill.prototype, "price_range", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'price_range_id' }),
    __metadata("design:type", Number)
], PriceFill.prototype, "price_range_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'percent' }),
    __metadata("design:type", Number)
], PriceFill.prototype, "percent", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        name: 'created_at',
    }),
    __metadata("design:type", Date)
], PriceFill.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        type: 'timestamp',
        nullable: true,
        default: null,
        name: 'updated_at',
    }),
    __metadata("design:type", Object)
], PriceFill.prototype, "updated_at", void 0);
exports.PriceFill = PriceFill = __decorate([
    (0, typeorm_1.Entity)()
], PriceFill);
//# sourceMappingURL=price-fill.entity.js.map