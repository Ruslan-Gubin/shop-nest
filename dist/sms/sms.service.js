"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const argon = __importStar(require("argon2"));
const crypto_1 = require("crypto");
const typeorm_2 = require("typeorm");
const sms_outbox_entity_1 = require("./entities/sms-outbox.entity");
let SmsService = class SmsService {
    smsRepository;
    dataSource;
    otp_ttl_ms = 5 * 60 * 1000;
    smsOnlineTtlMs = 30 * 1000;
    lastCheckTaskTime = new Date();
    constructor(smsRepository, dataSource) {
        this.smsRepository = smsRepository;
        this.dataSource = dataSource;
    }
    async requestOtp(dto) {
        const phone = dto.phone;
        let outbox = null;
        if (dto.device_id) {
            outbox = await this.smsRepository.findOne({
                where: { device_id: dto.device_id },
            });
        }
        if (outbox) {
            const last = new Date(outbox.updated_at || outbox.created_at).getTime();
            const expiresAt = last + 60 * 1000;
            const dateNow = Date.now();
            if (dateNow < expiresAt) {
                const leftSecond = Math.ceil((expiresAt - dateNow) / 1000);
                throw `Повторная отправка возможна через ${leftSecond} сек`;
            }
        }
        const device_id = dto.device_id ?? (0, crypto_1.randomUUID)();
        const code = this.generateCode();
        const codeHash = await argon.hash(code).catch((error) => {
            throw `Не удалось создать хэш кода, ${error}`;
        });
        const messageText = `Код подтверждения: ${code}. Действует 5 минут. ${dto.hash_code}`;
        console.log(code);
        if (outbox) {
            await this.update(outbox.id, {
                phone,
                code_hash: codeHash,
                message_text: messageText,
            });
        }
        else {
            outbox = await this.create({
                phone,
                code_hash: codeHash,
                message_text: messageText,
                device_id,
            });
        }
        return { phone, device_id };
    }
    async create(dto) {
        return this.smsRepository
            .save({
            phone: dto.phone,
            code_hash: dto.code_hash,
            message_text: dto.message_text,
            status: 'pending',
            device_id: dto.device_id || '',
        })
            .catch((error) => {
            throw `Не удалось создать запись на отправку SMS, ${error}`;
        });
    }
    async update(id, dto) {
        return this.smsRepository
            .update(id, {
            phone: dto.phone,
            code_hash: dto.code_hash,
            message_text: dto.message_text,
            status: 'pending',
            sender_phones: [],
            verify_attempts: 0,
        })
            .catch((error) => {
            throw `Не удалось изменить запись на отправку SMS, ${error}`;
        });
    }
    async delete(id) {
        return this.smsRepository.delete(id).catch((error) => {
            throw `Не удалось удалить запись, ${error}`;
        });
    }
    async claimNext(sender_phone) {
        this.lastCheckTaskTime = new Date();
        const sender = sender_phone.trim();
        const cutoff = new Date(Date.now() - this.otp_ttl_ms);
        await this.cleanupExpired(cutoff);
        const task = await this.dataSource.transaction(async (manager) => {
            const found = await manager
                .createQueryBuilder(sms_outbox_entity_1.SmsOutbox, 'sms')
                .where(`(sms.status = :pending
              OR (sms.status IN (:...errorStatuses) AND NOT (:sender = ANY(sms.sender_phones))))
           AND sms.updated_at > :cutoff`, {
                pending: 'pending',
                errorStatuses: sms_outbox_entity_1.SMS_ERROR_STATUSES,
                sender,
                cutoff,
            })
                .orderBy("CASE WHEN sms.status = 'pending' THEN 0 ELSE 1 END", 'ASC')
                .addOrderBy('sms.created_at', 'ASC')
                .limit(1)
                .setLock('pessimistic_write')
                .setOnLocked('skip_locked')
                .getOne()
                .catch((error) => {
                throw `Не удалось получить запись на отправку SMS, ${error}`;
            });
            if (found) {
                found.status = 'in_work';
                found.sender_phones = [...(found.sender_phones ?? []), sender];
                await manager.save(found).catch((error) => {
                    throw `Не удалось взять запись в работу, ${error}`;
                });
            }
            return found;
        });
        return task;
    }
    isDeviceReadyForSms() {
        const diffMs = Date.now() - this.lastCheckTaskTime.getTime();
        return diffMs < this.smsOnlineTtlMs;
    }
    async markDelivered(id) {
        await this.getOneTaskById(id);
        await this.smsRepository
            .update(id, {
            status: 'delivered',
        })
            .catch((error) => {
            throw `Не удалось обновить статус для задачи ${id}, ${error}`;
        });
    }
    async markFailed(id, dto) {
        await this.getOneTaskById(id);
        await this.smsRepository
            .update(id, {
            status: this.mapErrorCodeToStatus(dto.error_code),
        })
            .catch((error) => {
            throw `Не удалось обновить запись на отправку SMS, ${error}`;
        });
    }
    async getOneTaskById(id) {
        const record = await this.smsRepository
            .findOne({ where: { id } })
            .catch((error) => {
            throw `Не удалось получить запись на отправку SMS, ${error}`;
        });
        if (!record) {
            throw 'Запись на отправку SMS не найдена';
        }
        return record;
    }
    async verifyOtp(dto) {
        const record = await this.smsRepository
            .findOne({
            where: { phone: dto.phone },
        })
            .catch((error) => {
            throw `Не удалось найти запись кода подтверждения, ${error}`;
        });
        if (!record) {
            throw 'Код не найден. Запросите новый код';
        }
        if (record.verify_attempts >= 5) {
            throw 'Превышено число попыток. Запросите новый код';
        }
        const updatedAt = new Date(record.updated_at || record.created_at).getTime();
        if (Date.now() > updatedAt + this.otp_ttl_ms) {
            await this.delete(record.id);
            throw 'Срок действия кода истёк. Запросите новый код';
        }
        const isValid = await argon
            .verify(record.code_hash, dto.code)
            .catch(() => false);
        if (!isValid) {
            await this.smsRepository
                .update(record.id, { verify_attempts: record.verify_attempts + 1 })
                .catch((error) => {
                throw `Не удалось обновить попытки ввода кода, ${error}`;
            });
            const left = 5 - record.verify_attempts;
            throw `Неверный код. Осталось попыток: ${left}`;
        }
        else {
            await this.delete(record.id);
        }
    }
    async cleanupExpired(cutoff) {
        await this.smsRepository
            .createQueryBuilder()
            .delete()
            .where('updated_at < :cutoff', { cutoff })
            .execute()
            .catch((error) => {
            throw `Не удалось очистить протухшие записи, ${error}`;
        });
    }
    mapErrorCodeToStatus(errorCode) {
        const errors = {
            no_balance: 'failed_no_balance',
            insufficient_balance: 'failed_no_balance',
            invalid_number: 'failed_invalid_number',
            invalid_recipient: 'failed_invalid_number',
            gateway: 'failed_gateway',
            network: 'failed_gateway',
            timeout: 'failed_gateway',
        };
        return errorCode && errors[errorCode] ? errors[errorCode] : 'failed';
    }
    generateCode() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }
};
exports.SmsService = SmsService;
exports.SmsService = SmsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(sms_outbox_entity_1.SmsOutbox)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], SmsService);
//# sourceMappingURL=sms.service.js.map