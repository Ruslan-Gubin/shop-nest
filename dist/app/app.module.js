"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("../auth/auth.module");
const jwt_guard_1 = require("../auth/guards/jwt.guard");
const product_module_1 = require("../product/product.module");
const users_module_1 = require("../users/users.module");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const category_module_1 = require("../category/category.module");
const price_type_module_1 = require("../price-type/price-type.module");
const cart_discounts_module_1 = require("../cart-discounts/cart-discounts.module");
const promotions_module_1 = require("../promotions/promotions.module");
const price_fill_module_1 = require("../price-fill/price-fill.module");
const price_range_module_1 = require("../price-range/price-range.module");
const product_price_module_1 = require("../product-price/product-price.module");
const specifications_module_1 = require("../specifications/specifications.module");
const product_specification_module_1 = require("../product-specification/product-specification.module");
const warehouse_module_1 = require("../warehouse/warehouse.module");
const sector_module_1 = require("../sector/sector.module");
const product_stock_module_1 = require("../product-stock/product-stock.module");
const orders_module_1 = require("../orders/orders.module");
const order_product_module_1 = require("../order-product/order-product.module");
const payments_module_1 = require("../payments/payments.module");
const psb_module_1 = require("../psb/psb.module");
const search_module_1 = require("../search/search.module");
const address_module_1 = require("../address/address.module");
const product_review_module_1 = require("../product-review/product-review.module");
const product_question_module_1 = require("../product-question/product-question.module");
const transfers_module_1 = require("../transfers/transfers.module");
const receipt_module_1 = require("../receipt/receipt.module");
const product_source_record_module_1 = require("../product-source-record/product-source-record.module");
const photo_module_1 = require("../photo/photo.module");
const sms_module_1 = require("../sms/sms.module");
const isDev = process.env.npm_lifecycle_event === "start:dev";
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            jwt_1.JwtModule.register({}),
            auth_module_1.AuthModule,
            product_module_1.ProductModule,
            users_module_1.UsersModule,
            category_module_1.CategoryModule,
            price_type_module_1.PriceTypeModule,
            cart_discounts_module_1.CartDiscountsModule,
            promotions_module_1.PromotionsModule,
            price_fill_module_1.PriceFillModule,
            price_range_module_1.PriceRangeModule,
            product_price_module_1.ProductPriceModule,
            specifications_module_1.SpecificationsModule,
            product_specification_module_1.ProductSpecificationModule,
            warehouse_module_1.WarehouseModule,
            sector_module_1.SectorModule,
            product_stock_module_1.ProductStockModule,
            orders_module_1.OrdersModule,
            order_product_module_1.OrderProductModule,
            payments_module_1.PaymentsModule,
            psb_module_1.PsbModule,
            search_module_1.SearchModule,
            address_module_1.AddressModule,
            product_review_module_1.ProductReviewModule,
            product_question_module_1.ProductQuestionModule,
            transfers_module_1.TransfersModule,
            receipt_module_1.ReceiptModule,
            product_source_record_module_1.ProductSourceRecordModule,
            photo_module_1.PhotoModule,
            sms_module_1.SmsModule,
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    type: "postgres",
                    entities: [],
                    host: isDev ? "localhost" : configService.get("DB_HOST"),
                    port: isDev ? 5432 : configService.get("DB_PORT"),
                    username: isDev ? "postgres" : configService.get("DB_USERNAME"),
                    database: isDev ? "postgres" : configService.get("DB_DATABASE"),
                    password: isDev ? "123456" : configService.get("DB_PASSWORD"),
                    autoLoadEntities: true,
                    synchronize: true,
                    ssl: {
                        rejectUnauthorized: false,
                    },
                    extra: {
                        ssl: false,
                    },
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: jwt_guard_1.JwtGuard,
            },
            app_service_1.AppService,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map