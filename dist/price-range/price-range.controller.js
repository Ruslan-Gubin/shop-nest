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
exports.PriceRangeController = void 0;
const common_1 = require("@nestjs/common");
const price_range_service_1 = require("./price-range.service");
const response_1 = require("../helpers/response");
const create_price_range_dto_1 = require("./dto/create-price-range.dto");
let PriceRangeController = class PriceRangeController {
    priceRangeService;
    constructor(priceRangeService) {
        this.priceRangeService = priceRangeService;
    }
    async create(createDto) {
        try {
            const range = await this.priceRangeService.create(createDto);
            return (0, response_1.responseData)(range, 'success', [], 'Диапазон успешно добавлен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(range) {
        try {
            const rangeNumber = range ? Number(range) : undefined;
            const ranges = await this.priceRangeService.findAll(rangeNumber);
            return (0, response_1.responseData)(ranges, 'success', [], 'Список диапазонов получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const range = await this.priceRangeService.findOne(Number(id));
            return (0, response_1.responseData)(range, 'success', [], 'Диапазон получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateDto) {
        try {
            await this.priceRangeService.update(Number(id), updateDto);
            return (0, response_1.responseData)(null, 'success', [], 'Диапазон успешно обновлён');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.priceRangeService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Диапазон успешно удалён');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.PriceRangeController = PriceRangeController;
__decorate([
    (0, common_1.Post)('create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_price_range_dto_1.CreatePriceRangeDto]),
    __metadata("design:returntype", Promise)
], PriceRangeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(''),
    __param(0, (0, common_1.Query)('range')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriceRangeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriceRangeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_price_range_dto_1.CreatePriceRangeDto]),
    __metadata("design:returntype", Promise)
], PriceRangeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriceRangeController.prototype, "remove", null);
exports.PriceRangeController = PriceRangeController = __decorate([
    (0, common_1.Controller)('price-ranges'),
    __metadata("design:paramtypes", [price_range_service_1.PriceRangeService])
], PriceRangeController);
//# sourceMappingURL=price-range.controller.js.map