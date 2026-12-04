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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const payment_entity_1 = require("./entities/payment.entity");
const psb_service_1 = require("../psb/psb.service");
let PaymentsService = class PaymentsService {
    paymentsRepository;
    psbService;
    constructor(paymentsRepository, psbService) {
        this.paymentsRepository = paymentsRepository;
        this.psbService = psbService;
    }
    async createPaymentFromOrder(order_id, amount, order_number) {
        const createPaymentBank = await this.psbService.createPayment(amount, order_number, `Оплата заказа ${order_number} на сумму: ${order_number}`, 'gubin_ruslan@rambler.ru');
        return this.paymentsRepository
            .save({
            order: { id: order_id },
            amount,
            provider: 'psb',
            status: 'pending',
            qr_id: createPaymentBank.qr_id,
            qr_data: createPaymentBank.qr_data,
            qr_psb_id: createPaymentBank.qr_psb_id,
        })
            .catch((error) => {
            throw `Не удалось создать платёж для заказа ${order_id}, ${error.message}`;
        });
    }
    async refund(order_id, amount) {
        const findPayment = await this.findByOrder(order_id);
        if (!findPayment) {
            throw `Не удалось получить платежи заказа ${order_id}`;
        }
        if (findPayment && !findPayment.sbp_tran_id) {
            throw 'Не удалось получить sbp tran id для возврата';
        }
        if (amount > findPayment.amount) {
            throw 'Сумма возврата не должна превышать суммы заказа';
        }
        const refund = await this.psbService.refund(findPayment.sbp_tran_id, amount);
        await this.paymentsRepository
            .update(findPayment.id, {
            status: refund.result === 'SUCCESS' ? 'refunded' : 'failed',
            error_message: refund.message !== 'SUCCESS' &&
                refund.message.length > 0 &&
                refund.message !== findPayment.error_message
                ? refund.message
                : findPayment.error_message,
        })
            .catch((error) => {
            throw `Не удалось обновить платеж заказа, ${error}`;
        });
        return refund;
    }
    async findByOrder(order_id) {
        const payment = await this.paymentsRepository
            .findOne({ where: { order: { id: order_id } } })
            .catch((error) => {
            throw `Не удалось получить платежи заказа ${order_id}, ${error.message}`;
        });
        if (!payment) {
            throw 'Не удалось получить платеж заказа';
        }
        if (payment.status !== 'paid') {
            const updateStatus = await this.checkBankPayment(payment.qr_id, payment.id, payment.status, payment.error_message);
            console.log(updateStatus);
        }
        return payment;
    }
    async checkBankPayment(qr_id, id, prevStatus, prevErrorMessage) {
        const status = await this.psbService.getStatus(qr_id);
        return status;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __metadata("design:paramtypes", [Function, psb_service_1.PsbSbpService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map