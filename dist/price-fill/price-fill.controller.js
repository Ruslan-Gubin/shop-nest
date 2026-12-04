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
exports.PriceFillController = void 0;
const common_1 = require("@nestjs/common");
const price_fill_service_1 = require("./price-fill.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const response_1 = require("../helpers/response");
const create_price_fill_dto_1 = require("./dto/create-price-fill.dto");
const update_price_fill_dto_1 = require("./dto/update-price-fill.dto");
let PriceFillController = class PriceFillController {
    priceFillService;
    constructor(priceFillService) {
        this.priceFillService = priceFillService;
    }
    async create(createPriceFillDto) {
        try {
            const priceFill = await this.priceFillService.create(createPriceFillDto);
            return (0, response_1.responseData)(priceFill, 'success', [], 'Правила автозаполнения успешно добавлено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll() {
        try {
            const priceFills = await this.priceFillService.findAll();
            return (0, response_1.responseData)(priceFills, 'success', [], 'Список правил автозаполнения получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const priceFill = await this.priceFillService.findOne(Number(id));
            return (0, response_1.responseData)(priceFill, 'success', [], 'Правила автозаполнения получено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updatePriceFillDto) {
        try {
            await this.priceFillService.update(Number(id), updatePriceFillDto);
            return (0, response_1.responseData)(null, 'success', [], 'Правила автозаполнения успешно обновлено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.priceFillService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Правила автозаполнения успешно удалено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.PriceFillController = PriceFillController;
__decorate([
    (0, common_1.Post)('create'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_price_fill_dto_1.CreatePriceFillDto]),
    __metadata("design:returntype", Promise)
], PriceFillController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PriceFillController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriceFillController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_price_fill_dto_1.UpdatePriceFillDto]),
    __metadata("design:returntype", Promise)
], PriceFillController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriceFillController.prototype, "remove", null);
exports.PriceFillController = PriceFillController = __decorate([
    (0, common_1.Controller)('price-fill'),
    __metadata("design:paramtypes", [price_fill_service_1.PriceFillService])
], PriceFillController);
//# sourceMappingURL=price-fill.controller.js.map