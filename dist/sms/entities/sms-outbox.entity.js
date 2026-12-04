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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsOutbox = exports.SMS_ERROR_STATUSES = void 0;
const typeorm_1 = require("typeorm");
exports.SMS_ERROR_STATUSES = [
    'failed',
    'failed_no_balance',
    'failed_gateway',
];
let SmsOutbox = class SmsOutbox {
    id;
    phone;
    code_hash;
    message_text;
    status;
    verify_attempts;
    sender_phones;
    device_id;
    created_at;
    updated_at;
};
exports.SmsOutbox = SmsOutbox;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'int', name: 'id' }),
    __metadata("design:type", Number)
], SmsOutbox.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'phone' }),
    __metadata("design:type", String)
], SmsOutbox.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'code_hash' }),
    __metadata("design:type", String)
], SmsOutbox.prototype, "code_hash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'message_text' }),
    __metadata("design:type", String)
], SmsOutbox.prototype, "message_text", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', default: 'pending', name: 'status' }),
    __metadata("design:type", String)
], SmsOutbox.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0, name: 'verify_attempts' }),
    __metadata("design:type", Number)
], SmsOutbox.prototype, "verify_attempts", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { array: true, default: '{}', name: 'sender_phones' }),
    __metadata("design:type", Array)
], SmsOutbox.prototype, "sender_phones", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', name: 'device_id' }),
    __metadata("design:type", String)
], SmsOutbox.prototype, "device_id", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], SmsOutbox.prototype, "created_at", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], SmsOutbox.prototype, "updated_at", void 0);
exports.SmsOutbox = SmsOutbox = __decorate([
    (0, typeorm_1.Entity)('sms_outbox')
], SmsOutbox);
//# sourceMappingURL=sms-outbox.entity.js.map