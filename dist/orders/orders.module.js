"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const orders_controller_1 = require("./orders.controller");
const orders_service_1 = require("./orders.service");
const order_entity_1 = require("./entities/order.entity");
const address_module_1 = require("../address/address.module");
const order_product_module_1 = require("../order-product/order-product.module");
const product_module_1 = require("../product/product.module");
const cart_discounts_module_1 = require("../cart-discounts/cart-discounts.module");
const promotions_module_1 = require("../promotions/promotions.module");
const product_stock_module_1 = require("../product-stock/product-stock.module");
const warehouse_module_1 = require("../warehouse/warehouse.module");
const transfers_module_1 = require("../transfers/transfers.module");
const payments_module_1 = require("../payments/payments.module");
const sector_module_1 = require("../sector/sector.module");
let OrdersModule = class OrdersModule {
};
exports.OrdersModule = OrdersModule;
exports.OrdersModule = OrdersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([order_entity_1.Order]),
            address_module_1.AddressModule,
            order_product_module_1.OrderProductModule,
            product_module_1.ProductModule,
            cart_discounts_module_1.CartDiscountsModule,
            promotions_module_1.PromotionsModule,
            product_stock_module_1.ProductStockModule,
            warehouse_module_1.WarehouseModule,
            transfers_module_1.TransfersModule,
            payments_module_1.PaymentsModule,
            sector_module_1.SectorModule,
        ],
        controllers: [orders_controller_1.OrdersController],
        providers: [orders_service_1.OrdersService],
    })
], OrdersModule);
//# sourceMappingURL=orders.module.js.map