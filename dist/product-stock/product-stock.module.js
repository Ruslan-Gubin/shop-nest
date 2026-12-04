"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductStockModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_stock_controller_1 = require("./product-stock.controller");
const product_stock_service_1 = require("./product-stock.service");
const product_stock_entity_1 = require("./entities/product-stock.entity");
let ProductStockModule = class ProductStockModule {
};
exports.ProductStockModule = ProductStockModule;
exports.ProductStockModule = ProductStockModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([product_stock_entity_1.ProductStock])],
        controllers: [product_stock_controller_1.ProductStockController],
        providers: [product_stock_service_1.ProductStockService],
        exports: [product_stock_service_1.ProductStockService],
    })
], ProductStockModule);
//# sourceMappingURL=product-stock.module.js.map