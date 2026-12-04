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
exports.ProductSpecificationController = void 0;
const common_1 = require("@nestjs/common");
const product_specification_service_1 = require("./product-specification.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const create_product_specification_dto_1 = require("./dto/create-product-specification.dto");
const update_product_specification_dto_1 = require("./dto/update-product-specification.dto");
const public_decorator_1 = require("../auth/decorators/public.decorator");
let ProductSpecificationController = class ProductSpecificationController {
    productSpecificationService;
    constructor(productSpecificationService) {
        this.productSpecificationService = productSpecificationService;
    }
    async create(createProductSpecificationDto) {
        try {
            const productSpecification = await this.productSpecificationService.create(createProductSpecificationDto);
            return (0, response_1.responseData)(productSpecification, 'success', [], 'Значение характеристики товара успешно добавлено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async createMany(items) {
        try {
            const productSpecifications = await this.productSpecificationService.createMany(items);
            return (0, response_1.responseData)(productSpecifications, 'success', [], 'Значения характеристик товара успешно добавлены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(productId, specificationId) {
        try {
            const specifications = await this.productSpecificationService.findAll(productId ? Number(productId) : undefined, specificationId ? Number(specificationId) : undefined);
            return (0, response_1.responseData)(specifications, 'success', [], 'Список значений характеристик товара получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByProductId(productId) {
        try {
            const specifications = await this.productSpecificationService.findByProductId(Number(productId));
            return (0, response_1.responseData)(specifications, 'success', [], 'Характеристики товара получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const specification = await this.productSpecificationService.findOne(Number(id));
            return (0, response_1.responseData)(specification, 'success', [], 'Значение характеристики товара получено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateProductSpecificationDto) {
        try {
            await this.productSpecificationService.update(Number(id), updateProductSpecificationDto);
            return (0, response_1.responseData)(null, 'success', [], 'Значение характеристики товара успешно обновлено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.productSpecificationService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Значение характеристики товара успешно удалено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async removeByProductId(productId) {
        try {
            await this.productSpecificationService.deleteByProductId(Number(productId));
            return (0, response_1.responseData)(null, 'success', [], 'Характеристики товара успешно удалены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.ProductSpecificationController = ProductSpecificationController;
__decorate([
    (0, common_1.Post)('create'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_specification_dto_1.CreateProductSpecificationDto]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('create-many'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "createMany", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('productId')),
    __param(1, (0, common_1.Query)('specificationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "findAll", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('product/:productId'),
    __param(0, (0, common_1.Param)('productId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "findByProductId", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_product_specification_dto_1.UpdateProductSpecificationDto]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)('product/:productId'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('productId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductSpecificationController.prototype, "removeByProductId", null);
exports.ProductSpecificationController = ProductSpecificationController = __decorate([
    (0, common_1.Controller)('product-specifications'),
    __metadata("design:paramtypes", [product_specification_service_1.ProductSpecificationService])
], ProductSpecificationController);
//# sourceMappingURL=product-specification.controller.js.map