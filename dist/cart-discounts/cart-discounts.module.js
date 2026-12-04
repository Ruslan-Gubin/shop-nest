"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartDiscountsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const cart_discounts_service_1 = require("./cart-discounts.service");
const cart_discounts_controller_1 = require("./cart-discounts.controller");
const cart_discount_entity_1 = require("./entities/cart-discount.entity");
let CartDiscountsModule = class CartDiscountsModule {
};
exports.CartDiscountsModule = CartDiscountsModule;
exports.CartDiscountsModule = CartDiscountsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([cart_discount_entity_1.CartDiscount])],
        controllers: [cart_discounts_controller_1.CartDiscountsController],
        providers: [cart_discounts_service_1.CartDiscountsService],
        exports: [cart_discounts_service_1.CartDiscountsService],
    })
], CartDiscountsModule);
//# sourceMappingURL=cart-discounts.module.js.map