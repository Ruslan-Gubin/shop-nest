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
exports.PriceTypeController = void 0;
const common_1 = require("@nestjs/common");
const price_type_service_1 = require("./price-type.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const create_price_type_dto_1 = require("./dto/create-price-type.dto");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
let PriceTypeController = class PriceTypeController {
    priceTypeService;
    constructor(priceTypeService) {
        this.priceTypeService = priceTypeService;
    }
    async create(createPriceTypeDto, user) {
        try {
            const priceType = await this.priceTypeService.create({
                ...createPriceTypeDto,
                created_user_id: user.sub,
            });
            return (0, response_1.responseData)(priceType, 'success', [], 'Тип цены успешно добавлен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(page, limit, name) {
        try {
            const priceTypes = await this.priceTypeService.findAll(page, limit, name);
            const totalCount = await this.priceTypeService.getTotalCount(name);
            return (0, response_1.responseData)({ priceTypes, totalCount, paginationPage: page }, 'success', [], 'Список типов цен получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAllMy(user, page, limit, name) {
        try {
            const priceTypes = await this.priceTypeService.findAll(page, limit, name, user.sub);
            const totalCount = await this.priceTypeService.getTotalCount(name, user.sub);
            return (0, response_1.responseData)({ priceTypes, totalCount, paginationPage: page }, 'success', [], 'Список типов цен получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const priceType = await this.priceTypeService.findOne(Number(id));
            return (0, response_1.responseData)(priceType, 'success', [], 'Тип цены получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updatePriceTypeDto) {
        try {
            await this.priceTypeService.update(Number(id), updatePriceTypeDto);
            return (0, response_1.responseData)(null, 'success', [], 'Тип цены успешно обновлён');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.priceTypeService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Тип цены успешно удалён');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.PriceTypeController = PriceTypeController;
__decorate([
    (0, common_1.Post)('create'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_price_type_dto_1.CreatePriceTypeDto, Object]),
    __metadata("design:returntype", Promise)
], PriceTypeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('types'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], PriceTypeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('price-types/my'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Query)('name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], PriceTypeController.prototype, "findAllMy", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriceTypeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_price_type_dto_1.CreatePriceTypeDto]),
    __metadata("design:returntype", Promise)
], PriceTypeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriceTypeController.prototype, "remove", null);
exports.PriceTypeController = PriceTypeController = __decorate([
    (0, common_1.Controller)('price-type'),
    __metadata("design:paramtypes", [price_type_service_1.PriceTypeService])
], PriceTypeController);
//# sourceMappingURL=price-type.controller.js.map