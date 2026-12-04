"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_controller_1 = require("./product.controller");
const product_service_1 = require("./product.service");
const product_entity_1 = require("./entities/product.entity");
const product_stock_module_1 = require("../product-stock/product-stock.module");
const product_price_module_1 = require("../product-price/product-price.module");
const category_module_1 = require("../category/category.module");
const search_module_1 = require("../search/search.module");
const product_review_module_1 = require("../product-review/product-review.module");
const photo_module_1 = require("../photo/photo.module");
const storage_module_1 = require("../storage/storage.module");
let ProductModule = class ProductModule {
};
exports.ProductModule = ProductModule;
exports.ProductModule = ProductModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([product_entity_1.Product]),
            product_stock_module_1.ProductStockModule,
            product_price_module_1.ProductPriceModule,
            category_module_1.CategoryModule,
            search_module_1.SearchModule,
            product_review_module_1.ProductReviewModule,
            photo_module_1.PhotoModule,
            storage_module_1.StorageModule,
        ],
        controllers: [product_controller_1.ProductController],
        providers: [product_service_1.ProductService],
        exports: [product_service_1.ProductService],
    })
], ProductModule);
//# sourceMappingURL=product.module.js.map