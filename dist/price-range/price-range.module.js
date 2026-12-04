"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceRangeModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const price_range_service_1 = require("./price-range.service");
const price_range_controller_1 = require("./price-range.controller");
const price_range_entity_1 = require("./entities/price-range.entity");
let PriceRangeModule = class PriceRangeModule {
};
exports.PriceRangeModule = PriceRangeModule;
exports.PriceRangeModule = PriceRangeModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([price_range_entity_1.PriceRange])],
        controllers: [price_range_controller_1.PriceRangeController],
        providers: [price_range_service_1.PriceRangeService],
        exports: [price_range_service_1.PriceRangeService],
    })
], PriceRangeModule);
//# sourceMappingURL=price-range.module.js.map