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
exports.ProductSourceRecordController = void 0;
const common_1 = require("@nestjs/common");
const product_source_record_service_1 = require("./product-source-record.service");
const check_import_items_dto_1 = require("./dto/check-import-items.dto");
const create_product_from_record_dto_1 = require("./dto/create-product-from-record.dto");
const save_record_dto_1 = require("./dto/save-record.dto");
const response_1 = require("../helpers/response");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
let ProductSourceRecordController = class ProductSourceRecordController {
    productSourceRecordService;
    constructor(productSourceRecordService) {
        this.productSourceRecordService = productSourceRecordService;
    }
    async getRecordInfo(value) {
        try {
            const record = await this.productSourceRecordService.findRecord(value);
            return (0, response_1.responseData)(record, "success", [], "Запись получена");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async saveRecord(payload) {
        try {
            const result = await this.productSourceRecordService.saveGeneratedRecord(payload);
            return (0, response_1.responseData)(result, "success", [], "Запись сгенерированного товара сохранена");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async checkImportItems(items) {
        try {
            const result = await this.productSourceRecordService.checkImportItems(items);
            return (0, response_1.responseData)(result, "success", [], "Статусы получены");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
    async createProductFromRecord(payload) {
        try {
            const result = await this.productSourceRecordService.createProductFromRecord(payload);
            return (0, response_1.responseData)(result, "success", [], "Товар успешно создан из записи");
        }
        catch (error) {
            return (0, response_1.responseData)(null, "error", [], error);
        }
    }
};
exports.ProductSourceRecordController = ProductSourceRecordController;
__decorate([
    (0, common_1.Get)(":value"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    __param(0, (0, common_1.Param)("value")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductSourceRecordController.prototype, "getRecordInfo", null);
__decorate([
    (0, common_1.Post)("save-record"),
    (0, roles_decorator_1.Roles)("admin", "moderator"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [save_record_dto_1.SaveGeneratedRecordDto]),
    __metadata("design:returntype", Promise)
], ProductSourceRecordController.prototype, "saveRecord", null);
__decorate([
    (0, common_1.Post)("check-import-items"),
    __param(0, (0, common_1.Body)(new common_1.ParseArrayPipe({ items: check_import_items_dto_1.CheckImportItemDto }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], ProductSourceRecordController.prototype, "checkImportItems", null);
__decorate([
    (0, common_1.Post)("create-product"),
    (0, roles_decorator_1.Roles)("admin"),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_product_from_record_dto_1.CreateProductFromRecordDto]),
    __metadata("design:returntype", Promise)
], ProductSourceRecordController.prototype, "createProductFromRecord", null);
exports.ProductSourceRecordController = ProductSourceRecordController = __decorate([
    (0, common_1.Controller)("product-source-record"),
    __metadata("design:paramtypes", [product_source_record_service_1.ProductSourceRecordService])
], ProductSourceRecordController);
//# sourceMappingURL=product-source-record.controller.js.map