"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductSourceRecordModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_module_1 = require("../product/product.module");
const product_price_module_1 = require("../product-price/product-price.module");
const price_type_module_1 = require("../price-type/price-type.module");
const product_specification_module_1 = require("../product-specification/product-specification.module");
const specifications_module_1 = require("../specifications/specifications.module");
const category_module_1 = require("../category/category.module");
const product_source_record_entity_1 = require("./entities/product-source-record.entity");
const product_source_record_controller_1 = require("./product-source-record.controller");
const product_source_record_service_1 = require("./product-source-record.service");
let ProductSourceRecordModule = class ProductSourceRecordModule {
};
exports.ProductSourceRecordModule = ProductSourceRecordModule;
exports.ProductSourceRecordModule = ProductSourceRecordModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([product_source_record_entity_1.ProductSourceRecord]),
            product_module_1.ProductModule,
            product_price_module_1.ProductPriceModule,
            price_type_module_1.PriceTypeModule,
            product_specification_module_1.ProductSpecificationModule,
            specifications_module_1.SpecificationsModule,
            category_module_1.CategoryModule,
        ],
        controllers: [product_source_record_controller_1.ProductSourceRecordController],
        providers: [product_source_record_service_1.ProductSourceRecordService],
        exports: [product_source_record_service_1.ProductSourceRecordService],
    })
], ProductSourceRecordModule);
//# sourceMappingURL=product-source-record.module.js.map