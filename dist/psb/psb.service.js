"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var PsbSbpService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PsbSbpService = void 0;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const SIGN_FIELDS_GATEWAY = ["AMOUNT", "CURRENCY", "TERMINAL", "TRTYPE", "BACKREF", "ORDER"];
const SIGN_FIELDS_QR_STATUS = ["RND_NUMBER", "TERMINAL"];
const SIGN_FIELDS_REFUND = ["SBP_TRAN_ID", "RND_NUMBER"];
const VERIFY_FIELDS_TERMINAL_PARAMS = ["SBP_ID", "SBP_ACCOUNT_NUMBER", "SBP_MERCHANT"];
const VERIFY_FIELDS_REG_QR = ["QR_ID", "QR_DATA"];
const VERIFY_FIELDS_QR_STATUS = ["RND_NUMBER", "TERMINAL"];
const NSPK_STATUS_MAP = {
    NTST: "pending",
    ACWP: "paid",
    RJCT: "rejected",
    RCVD: "processing",
};
let PsbSbpService = PsbSbpService_1 = class PsbSbpService {
    logger = new common_1.Logger(PsbSbpService_1.name);
    BASE_URL = "https://test.3ds.payment.ru";
    TERMINAL = "79036768";
    MERCHANT = "790367686219999";
    MERCH_NAME = "TEST_MERCH";
    KEY_COMP1 = "C50E41160302E0F5D6D59F1AA3925C45";
    KEY_COMP2 = "00000000000000000000000000000000";
    BACKREF_URL = "http://localhost:4010";
    NOTIFY_URL = "http://localhost:4010/payments/psb/callback";
    sbpId = "";
    sbpAccountNumber = "";
    sbpMerchant = "";
    async ensureSbpParams() {
        if (this.sbpId && this.sbpAccountNumber && this.sbpMerchant)
            return;
        const params = {
            AMOUNT: "500.00",
            CURRENCY: "RUB",
            TERMINAL: this.TERMINAL,
            TRTYPE: "1",
            BACKREF: this.BACKREF_URL,
            ORDER: "124443534",
            MERCH_NAME: this.MERCH_NAME,
            MERCHANT: this.MERCHANT,
        };
        const res = await this.postPSB("/cgi-bin/SBP/get_terminal_parms", params, SIGN_FIELDS_GATEWAY);
        if (res.ERROR)
            throw `ПСБ get_terminal_parms: ${res.ERROR}`;
        if (!res.SBP_ID || !res.SBP_ACCOUNT_NUMBER || !res.SBP_MERCHANT)
            throw "ПСБ не вернул идентификаторы НСПК";
        this.verifyBankSign(res, VERIFY_FIELDS_TERMINAL_PARAMS, res.P_SIGN);
        this.sbpId = res.SBP_ID;
        this.sbpAccountNumber = res.SBP_ACCOUNT_NUMBER;
        this.sbpMerchant = res.SBP_MERCHANT;
        this.logger.log("Параметры НСПК получены");
    }
    async createPayment(amount, orderNumber, description, email) {
        await this.ensureSbpParams();
        const params = {
            AMOUNT: (amount / 100).toFixed(2),
            CURRENCY: "RUB",
            ORDER: orderNumber,
            EMAIL: email || "",
            DESC: description || `Оплата заказа ${orderNumber}`,
            TERMINAL: this.TERMINAL,
            TRTYPE: "1",
            MERCH_NAME: this.MERCH_NAME,
            MERCHANT: this.MERCHANT,
            BACKREF: this.BACKREF_URL,
            NOTIFY_URL: this.NOTIFY_URL,
            SBP_ID: this.sbpId,
            SBP_ACCOUNT_NUMBER: this.sbpAccountNumber,
            SBP_MERCHANT: this.sbpMerchant,
            REGIME: "desktop",
            QR_TTL: "4320",
            SBP_QR_IMG_TYPE: "image/png",
        };
        const res = await this.postPSB("/cgi-bin/SBP/reg_qr", params, SIGN_FIELDS_GATEWAY);
        if (res.ERROR)
            throw `ПСБ reg_qr: ${res.ERROR}`;
        if (!res.QR_ID || !res.QR_DATA || !res.QR_IMG_DATA)
            throw `ПСБ reg_qr: неполный ответ — ${JSON.stringify(res)}`;
        this.verifyBankSign(res, VERIFY_FIELDS_REG_QR, res.P_SIGN);
        return {
            qr_id: res.QR_ID,
            qr_data: res.QR_DATA,
            qr_psb_id: res.QR_PSB_ID || "",
        };
    }
    async getStatus(qrId) {
        const rnd = String(Math.floor(Math.random() * 9999999999));
        const params = {
            NSPK_JSON_DATA: JSON.stringify({ qrcIds: [qrId] }),
            RND_NUMBER: rnd,
            TERMINAL: this.TERMINAL,
        };
        const res = await this.postPSB("/cgi-bin/SBP/get_qr_status", params, SIGN_FIELDS_QR_STATUS);
        if (res.ERROR)
            throw `ПСБ get_qr_status: ${res.ERROR}`;
        if (!res.NSPK_JSON_RESP_DATA?.data?.length)
            throw `ПСБ get_qr_status: нет данных для QR ${qrId}`;
        this.verifyBankSign(res, VERIFY_FIELDS_QR_STATUS, res.P_SIGN);
        const item = res.NSPK_JSON_RESP_DATA.data[0];
        return {
            status: NSPK_STATUS_MAP[item.status] ?? "pending",
            sbp_tran_id: item.trxId,
        };
    }
    handleCallback(body) {
        const expectedSign = this.signPsb(body, SIGN_FIELDS_GATEWAY);
        if (body.P_SIGN !== expectedSign) {
            this.logger.error("Неверная подпись callback от ПСБ");
            throw "Неверная подпись callback";
        }
        if (!body.ORDER || !body.AMOUNT || !body.QR_ID || !body.SBP_TRAN_ID)
            throw "Неполный callback от ПСБ";
        return {
            orderNumber: body.ORDER,
            amount: Math.round(parseFloat(body.AMOUNT) * 100),
            qrId: body.QR_ID,
            sbpTranId: body.SBP_TRAN_ID,
        };
    }
    async refund(sbpTranId, amount) {
        const rnd = String(Math.floor(Math.random() * 9999999999));
        const params = {
            SBP_TRAN_ID: sbpTranId,
            AMOUNT: (amount / 100).toFixed(2),
            TERMINAL: this.TERMINAL,
            RECEIVER_PHONE: "",
            RECEIVER_BANK_ID: "",
            RND_NUMBER: rnd,
        };
        const res = await this.postPSB("/cgi-bin/SBP/refund", params, SIGN_FIELDS_REFUND);
        if (res.ERROR)
            throw `ПСБ refund: ${res.ERROR}`;
        if (res.REFUND_PROC_RESULT === "FATAL ERROR")
            throw `ПСБ refund: критическая ошибка — ${res.REFUND_PROC_MESS}`;
        if (res.REFUND_PROC_RESULT === "ERROR")
            throw `ПСБ refund: ошибка — ${res.REFUND_PROC_MESS}`;
        const result = res && res?.REFUND_PROC_RESULT && res.REFUND_PROC_RESULT === "SUCCESS"
            ? "SUCCESS"
            : "NOT COMPLETED";
        const message = res?.REFUND_PROC_MESS || "";
        return { result, message };
    }
    signPsb(params, fields) {
        const keyComp1 = Buffer.from(this.KEY_COMP1, "hex");
        const keyComp2 = Buffer.from(this.KEY_COMP2, "hex");
        const key = keyComp1.map((byte, i) => byte ^ keyComp2[i]);
        const mac = fields
            .map((field) => {
            const value = params[field] ?? "";
            return value.length > 0 ? `${value.length}${value}` : "-";
        })
            .join("");
        return (0, node_crypto_1.createHmac)("sha256", key).update(mac).digest("hex").toUpperCase();
    }
    verifyBankSign(response, fields, bankSign) {
        if (!bankSign) {
            this.logger.warn("Ответ ПСБ не содержит P_SIGN — пропускаю проверку");
            return;
        }
        const expected = this.signPsb(response, fields);
        if (expected !== bankSign) {
            this.logger.warn("Подпись банка не совпадает — возможна подмена");
        }
    }
    async postPSB(path, params, sign_fields) {
        const url = `${this.BASE_URL}${path}`;
        return fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                ...params,
                P_SIGN: this.signPsb(params, sign_fields),
            }).toString(),
        })
            .then((response) => {
            if (!response.ok) {
                throw `HTTP ${response.status}`;
            }
            return response.json();
        })
            .then((response) => {
            return response;
        })
            .catch((error) => {
            throw `Ошибка запроса к ПСБ (${path}): ${error}`;
        });
    }
};
exports.PsbSbpService = PsbSbpService;
exports.PsbSbpService = PsbSbpService = PsbSbpService_1 = __decorate([
    (0, common_1.Injectable)()
], PsbSbpService);
//# sourceMappingURL=psb.service.js.map