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
exports.SectorController = void 0;
const common_1 = require("@nestjs/common");
const update_sectors_dto_1 = require("./dto/update-sectors.dto");
const sector_service_1 = require("./sector.service");
const response_1 = require("../helpers/response");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const roles_guard_1 = require("../auth/guards/roles.guard");
const public_decorator_1 = require("../auth/decorators/public.decorator");
let SectorController = class SectorController {
    sectorService;
    constructor(sectorService) {
        this.sectorService = sectorService;
    }
    async findByWarehouseId(warehouse_id) {
        try {
            const sectors = await this.sectorService.findByWarehouseId(warehouse_id);
            return (0, response_1.responseData)(sectors, 'success', [], 'Сектора склада получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getAllDelivery() {
        try {
            const sectors = await this.sectorService.getAllDelivery();
            return (0, response_1.responseData)(sectors, 'success', [], 'Все сектора доставки получены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async updateSectors(warehouse_id, updateSectorsDto) {
        try {
            await this.sectorService.updateSectors(warehouse_id, updateSectorsDto);
            return (0, response_1.responseData)(null, 'success', [], 'Сектора склада сохранены');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.SectorController = SectorController;
__decorate([
    (0, common_1.Get)('warehouse/:warehouse_id'),
    __param(0, (0, common_1.Param)('warehouse_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SectorController.prototype, "findByWarehouseId", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('delivery'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SectorController.prototype, "getAllDelivery", null);
__decorate([
    (0, common_1.Patch)('warehouse/:warehouse_id'),
    (0, roles_decorator_1.Roles)('admin', 'moderator'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('warehouse_id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)(new common_1.ParseArrayPipe({ items: update_sectors_dto_1.UpdateSectorDto }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Array]),
    __metadata("design:returntype", Promise)
], SectorController.prototype, "updateSectors", null);
exports.SectorController = SectorController = __decorate([
    (0, common_1.Controller)('sectors'),
    __metadata("design:paramtypes", [sector_service_1.SectorService])
], SectorController);
//# sourceMappingURL=sector.controller.js.map