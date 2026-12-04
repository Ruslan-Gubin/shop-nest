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
exports.Search = void 0;
const typeorm_1 = require("typeorm");
let Search = class Search {
    id;
    text;
    result_count;
    views;
    created_at;
    updated_at;
};
exports.Search = Search;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], Search.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, unique: true, name: 'text' }),
    __metadata("design:type", String)
], Search.prototype, "text", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'result_count' }),
    __metadata("design:type", Number)
], Search.prototype, "result_count", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1, name: 'views' }),
    __metadata("design:type", Number)
], Search.prototype, "views", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Search.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', nullable: true, default: null }),
    __metadata("design:type", Object)
], Search.prototype, "updated_at", void 0);
exports.Search = Search = __decorate([
    (0, typeorm_1.Entity)({ name: 'search_queries' })
], Search);
//# sourceMappingURL=search.entity.js.map