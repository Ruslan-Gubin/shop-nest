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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductPriceController = void 0;
const common_1 = require("@nestjs/common");
const product_price_service_1 = require("./product-price.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const create_product_price_dto_1 = require("./dto/create-product-price.dto");
const update_product_price_dto_1 = require("./dto/update-product-price.dto");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const optional_jwt_auth_guard_1 = require("../auth/guards/optional-jwt-auth.guard");
let ProductPriceController = class ProductPriceController {
    productPriceService;
    constructor(productPriceService) {
        this.productPriceService = productPriceService;
    }
    async create(createProductPriceDto) {
        try {
            const productPrice = await this.productPriceService.create(createProductPriceDto);
            return (0, response_1.responseData)(productPrice, 'success', [], 'Цена товара успешно добавлена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(product_id) {
        try {
            const productPrices = await this.productPriceService.findAll(product_id);
            return (0, response_1.responseData)(productPrices, 'success', [], 'Список цен товаров получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getProductPricesForUser(product_id, user) {
        try {
            const productPrices = await this.productPriceService.getProductPricesForUser(user?.role ? user.role : 'user', product_id);
            return (0, response_1.responseData)(productPrices, 'success', [], 'Список цен товара для пользователя получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const productPrice = await this.productPriceService.findOne(Number(id));
            return (0, response_1.responseData)(productPrice, 'success', [], 'Цена товара получена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateProductPriceDto) {
        try {
            await this.productPriceService.update(Number(id), updateProductPriceDto);
            return (0, response_1.responseData)(null, 'success', [], 'Цена товара успешно обновлена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.productPriceService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Цена товара успешно удалена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.ProductPriceController = ProductPriceController;
__decorate([
    (0, common_1.Post)('create'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_price_dto_1.CreateProductPriceDto]),
    __metadata("design:returntype", Promise)
], ProductPriceController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':product_id'),
    __param(0, (0, common_1.Param)('product_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductPriceController.prototype, "findAll", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.Get)('for-user/:product_id'),
    __param(0, (0, common_1.Param)('product_id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProductPriceController.prototype, "getProductPricesForUser", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductPriceController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_price_dto_1.UpdateProductPriceDto]),
    __metadata("design:returntype", Promise)
], ProductPriceController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductPriceController.prototype, "remove", null);
exports.ProductPriceController = ProductPriceController = __decorate([
    (0, common_1.Controller)('product-price'),
    __metadata("design:paramtypes", [product_price_service_1.ProductPriceService])
], ProductPriceController);
//# sourceMappingURL=product-price.controller.js.map