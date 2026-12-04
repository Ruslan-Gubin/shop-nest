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
exports.ProductStockController = void 0;
const common_1 = require("@nestjs/common");
const product_stock_service_1 = require("./product-stock.service");
const create_product_stock_dto_1 = require("./dto/create-product-stock.dto");
const update_product_stock_dto_1 = require("./dto/update-product-stock.dto");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const public_decorator_1 = require("../auth/decorators/public.decorator");
let ProductStockController = class ProductStockController {
    productStockService;
    constructor(productStockService) {
        this.productStockService = productStockService;
    }
    async create(createProductStockDto) {
        try {
            const productStock = await this.productStockService.create(createProductStockDto);
            return (0, response_1.responseData)(productStock, 'success', [], 'Остатки товара успешно добавлены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async checkingBalances(items) {
        try {
            const stocksAvailability = await this.productStockService.checkStockAvailability(items);
            return (0, response_1.responseData)(stocksAvailability, 'success', [], 'Получена проверка остатков');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getProductAvailable(product_id) {
        try {
            const stockAvailable = await this.productStockService.getProductAvailable(Number(product_id));
            return (0, response_1.responseData)(stockAvailable, 'success', [], 'Получено максимальное количество остатков для товара');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getManyProductsAvailable(products) {
        try {
            const stocks = await this.productStockService.getManyProductAvailable(products);
            return (0, response_1.responseData)(stocks, 'success', [], 'Получены остатки для списка товаров');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(page, limit, product_id, warehouse_id) {
        try {
            const stocks = await this.productStockService.findAll(page, limit, product_id ? Number(product_id) : undefined, warehouse_id ? Number(warehouse_id) : undefined);
            const totalCount = await this.productStockService.getTotalCount(product_id ? Number(product_id) : undefined, warehouse_id ? Number(warehouse_id) : undefined);
            return (0, response_1.responseData)({ stocks, totalCount, paginationPage: page }, 'success', [], 'Список остатков товаров получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByProductId(productId) {
        try {
            const stocks = await this.productStockService.findByProductId(Number(productId));
            return (0, response_1.responseData)(stocks, 'success', [], 'Остатки товара получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByWarehouseId(warehouseId) {
        try {
            const stocks = await this.productStockService.findByWarehouseId(Number(warehouseId));
            return (0, response_1.responseData)(stocks, 'success', [], 'Остатки товара на складе получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getStocksByOrderId(orderId) {
        try {
            const stocks = await this.productStockService.getStocksByOrderId(Number(orderId));
            return (0, response_1.responseData)(stocks, 'success', [], 'Остатки товаров по заказу получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const stock = await this.productStockService.findOne(Number(id));
            return (0, response_1.responseData)(stock, 'success', [], 'Остатки товара получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateProductStockDto) {
        try {
            await this.productStockService.update(Number(id), updateProductStockDto);
            return (0, response_1.responseData)(null, 'success', [], 'Остатки товара успешно изменены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async updateQuantity(id, quantity) {
        try {
            await this.productStockService.updateQuantity(Number(id), quantity);
            return (0, response_1.responseData)(null, 'success', [], 'Количество остатков товара успешно обновлено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.productStockService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Остатки товара успешно удалены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.ProductStockController = ProductStockController;
__decorate([
    (0, common_1.Post)('create'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_stock_dto_1.CreateProductStockDto]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "create", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('checking-balances'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "checkingBalances", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('product-available/:product_id'),
    __param(0, (0, common_1.Param)('product_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "getProductAvailable", null);
__decorate([
    (0, common_1.Post)('products-available'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "getManyProductsAvailable", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('product_id')),
    __param(3, (0, common_1.Query)('warehouse_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('product/:productId'),
    __param(0, (0, common_1.Param)('productId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "findByProductId", null);
__decorate([
    (0, common_1.Get)('warehouse/:warehouseId'),
    __param(0, (0, common_1.Param)('warehouseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "findByWarehouseId", null);
__decorate([
    (0, common_1.Get)('order/:orderId'),
    __param(0, (0, common_1.Param)('orderId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "getStocksByOrderId", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_stock_dto_1.UpdateProductStockDto]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/quantity'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('quantity')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "updateQuantity", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductStockController.prototype, "remove", null);
exports.ProductStockController = ProductStockController = __decorate([
    (0, common_1.Controller)('product-stock'),
    __metadata("design:paramtypes", [product_stock_service_1.ProductStockService])
], ProductStockController);
//# sourceMappingURL=product-stock.controller.js.map