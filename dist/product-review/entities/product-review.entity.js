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
exports.ProductReview = void 0;
const typeorm_1 = require("typeorm");
const product_entity_1 = require("../../product/entities/product.entity");
let ProductReview = class ProductReview {
    id;
    product;
    create_user_id;
    dignities;
    disadvantages;
    comment;
    answer;
    rating;
    created_at;
    updated_at;
};
exports.ProductReview = ProductReview;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], ProductReview.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => product_entity_1.Product, { onDelete: 'CASCADE', eager: false }),
    (0, typeorm_1.JoinColumn)({ name: 'product_id' }),
    __metadata("design:type", product_entity_1.Product)
], ProductReview.prototype, "product", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'create_user_id' }),
    __metadata("design:type", Number)
], ProductReview.prototype, "create_user_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 1000, default: '', name: 'dignities' }),
    __metadata("design:type", String)
], ProductReview.prototype, "dignities", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 1000, default: '', name: 'disadvantages' }),
    __metadata("design:type", String)
], ProductReview.prototype, "disadvantages", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 1000, default: '', name: 'comment' }),
    __metadata("design:type", String)
], ProductReview.prototype, "comment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 1000, default: '', name: 'answer' }),
    __metadata("design:type", String)
], ProductReview.prototype, "answer", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'rating' }),
    __metadata("design:type", Number)
], ProductReview.prototype, "rating", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], ProductReview.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], ProductReview.prototype, "updated_at", void 0);
exports.ProductReview = ProductReview = __decorate([
    (0, typeorm_1.Entity)()
], ProductReview);
//# sourceMappingURL=product-review.entity.js.map