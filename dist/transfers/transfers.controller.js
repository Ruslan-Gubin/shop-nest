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
exports.TransfersController = void 0;
const common_1 = require("@nestjs/common");
const transfers_service_1 = require("./transfers.service");
const create_transfer_dto_1 = require("./dto/create-transfer.dto");
const update_transfer_dto_1 = require("./dto/update-transfer.dto");
const response_1 = require("../helpers/response");
let TransfersController = class TransfersController {
    transfersService;
    constructor(transfersService) {
        this.transfersService = transfersService;
    }
    async create(createTransferDto) {
        try {
            const transfer = await this.transfersService.create(createTransferDto);
            return (0, response_1.responseData)(transfer, 'success', [], 'Перемещение успешно создано');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAll(page, limit, status) {
        try {
            const [transfers, totalCount] = await this.transfersService.findAll(page, limit, status);
            return (0, response_1.responseData)({ transfers, totalCount, paginationPage: page }, 'success', [], 'Список перемещений получен');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findByOrderId(id) {
        try {
            const transfers = await this.transfersService.findByOrderId(Number(id));
            return (0, response_1.responseData)(transfers, 'success', [], 'Перемещения заказа получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findDeliveryByOrderId(id) {
        try {
            const transfers = await this.transfersService.findDeliveryByOrderId(Number(id));
            return (0, response_1.responseData)(transfers, 'success', [], 'Перемещения доставки заказа получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findAllInTransit(page, limit) {
        try {
            const pageNum = page ? parseInt(page, 10) : 1;
            const limitNum = limit ? parseInt(limit, 10) : 10;
            const [transfers, totalCount] = await this.transfersService.findAllInTransit(pageNum, limitNum);
            return (0, response_1.responseData)({ transfers, totalCount, paginationPage: pageNum }, 'success', [], 'Перемещения в пути получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async findOne(id) {
        try {
            const transfer = await this.transfersService.findOne(Number(id));
            return (0, response_1.responseData)(transfer, 'success', [], 'Перемещение получено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async update(id, updateTransferDto) {
        try {
            await this.transfersService.update(Number(id), updateTransferDto);
            return (0, response_1.responseData)(null, 'success', [], 'Перемещение успешно изменено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async remove(id) {
        try {
            await this.transfersService.remove(Number(id));
            return (0, response_1.responseData)(null, 'success', [], 'Перемещение успешно удалено');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.TransfersController = TransfersController;
__decorate([
    (0, common_1.Post)('create'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_transfer_dto_1.CreateTransferDto]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('transfer-order/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "findByOrderId", null);
__decorate([
    (0, common_1.Get)('delivery-order/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "findDeliveryByOrderId", null);
__decorate([
    (0, common_1.Get)('in-transit/active'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "findAllInTransit", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_transfer_dto_1.UpdateTransferDto]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TransfersController.prototype, "remove", null);
exports.TransfersController = TransfersController = __decorate([
    (0, common_1.Controller)('transfers'),
    __metadata("design:paramtypes", [transfers_service_1.TransfersService])
], TransfersController);
//# sourceMappingURL=transfers.controller.js.map