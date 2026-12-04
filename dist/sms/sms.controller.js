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
exports.SmsController = void 0;
const common_1 = require("@nestjs/common");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const response_1 = require("../helpers/response");
const sms_service_1 = require("./sms.service");
const get_outbox_dto_1 = require("./dto/get-outbox.dto");
const mark_failed_dto_1 = require("./dto/mark-failed.dto");
const request_otp_dto_1 = require("./dto/request-otp.dto");
let SmsController = class SmsController {
    smsService;
    constructor(smsService) {
        this.smsService = smsService;
    }
    async requestOtp(dto) {
        try {
            const result = await this.smsService.requestOtp(dto);
            return (0, response_1.responseData)(result, 'success', [], 'Создан запрос на отправку SMS');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async getOutbox(dto) {
        try {
            const message = await this.smsService.claimNext(dto.sender_phone);
            return (0, response_1.responseData)(message, 'success', [], 'Получена новая задача на отправку sms');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    canSendSms() {
        try {
            const canSend = this.smsService.isDeviceReadyForSms();
            return (0, response_1.responseData)(canSend, 'success', [], canSend
                ? 'Есть готовое устройство для отправки SMS'
                : 'Нет устройств в сети');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async markDelivered(id) {
        try {
            await this.smsService.markDelivered(id);
            return (0, response_1.responseData)(null, 'success', [], 'Задача успешно завершена');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
    async markFailed(id, dto) {
        try {
            await this.smsService.markFailed(id, dto);
            return (0, response_1.responseData)(null, 'success', [], 'Операция завершилась, ошибку записали в запись');
        }
        catch (error) {
            return (0, response_1.responseData)(null, 'error', [], error);
        }
    }
};
exports.SmsController = SmsController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('/request-otp'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [request_otp_dto_1.RequestOtpDto]),
    __metadata("design:returntype", Promise)
], SmsController.prototype, "requestOtp", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('/outbox'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_outbox_dto_1.GetOutboxDto]),
    __metadata("design:returntype", Promise)
], SmsController.prototype, "getOutbox", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('/can-send-sms'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Object)
], SmsController.prototype, "canSendSms", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('/outbox-delivered/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SmsController.prototype, "markDelivered", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('/outbox-failed/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, mark_failed_dto_1.MarkFailedDto]),
    __metadata("design:returntype", Promise)
], SmsController.prototype, "markFailed", null);
exports.SmsController = SmsController = __decorate([
    (0, common_1.Controller)('sms'),
    __metadata("design:paramtypes", [sms_service_1.SmsService])
], SmsController);
//# sourceMappingURL=sms.controller.js.map