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
exports.PriceRange = void 0;
const typeorm_1 = require("typeorm");
let PriceRange = class PriceRange {
    id;
    price_from;
    price_to;
    created_at;
    updated_at;
};
exports.PriceRange = PriceRange;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], PriceRange.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'price_from' }),
    __metadata("design:type", Number)
], PriceRange.prototype, "price_from", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'price_to' }),
    __metadata("design:type", Number)
], PriceRange.prototype, "price_to", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        name: 'created_at',
    }),
    __metadata("design:type", Date)
], PriceRange.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        type: 'timestamp',
        nullable: true,
        default: null,
        name: 'updated_at',
    }),
    __metadata("design:type", Object)
], PriceRange.prototype, "updated_at", void 0);
exports.PriceRange = PriceRange = __decorate([
    (0, typeorm_1.Entity)()
], PriceRange);
//# sourceMappingURL=price-range.entity.js.map