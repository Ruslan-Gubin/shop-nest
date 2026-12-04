"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceFillModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const price_fill_service_1 = require("./price-fill.service");
const price_fill_controller_1 = require("./price-fill.controller");
const price_fill_entity_1 = require("./entities/price-fill.entity");
const price_type_module_1 = require("../price-type/price-type.module");
let PriceFillModule = class PriceFillModule {
};
exports.PriceFillModule = PriceFillModule;
exports.PriceFillModule = PriceFillModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([price_fill_entity_1.PriceFill]), price_type_module_1.PriceTypeModule],
        controllers: [price_fill_controller_1.PriceFillController],
        providers: [price_fill_service_1.PriceFillService],
        exports: [price_fill_service_1.PriceFillService],
    })
], PriceFillModule);
//# sourceMappingURL=price-fill.module.js.map