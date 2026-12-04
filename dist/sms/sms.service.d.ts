import { DataSource, Repository } from 'typeorm';
import { CreateSmsOutboxDto } from './dto/create-sms-outbox.dto';
import { MarkFailedDto } from './dto/mark-failed.dto';
import { RequestOtpDto } from './dto/request-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { SmsOutbox } from './entities/sms-outbox.entity';
export declare class SmsService {
    private readonly smsRepository;
    private readonly dataSource;
    private readonly otp_ttl_ms;
    private readonly smsOnlineTtlMs;
    private lastCheckTaskTime;
    constructor(smsRepository: Repository<SmsOutbox>, dataSource: DataSource);
    requestOtp(dto: RequestOtpDto): Promise<{
        phone: string;
        device_id: string;
    }>;
    create(dto: CreateSmsOutboxDto): Promise<SmsOutbox>;
    update(id: number, dto: CreateSmsOutboxDto): Promise<import("typeorm").UpdateResult>;
    delete(id: number): Promise<import("typeorm").DeleteResult>;
    claimNext(sender_phone: string): Promise<SmsOutbox | null>;
    isDeviceReadyForSms(): boolean;
    markDelivered(id: number): Promise<void>;
    markFailed(id: number, dto: MarkFailedDto): Promise<void>;
    getOneTaskById(id: number): Promise<SmsOutbox>;
    verifyOtp(dto: VerifyOtpDto): Promise<void>;
    private cleanupExpired;
    private mapErrorCodeToStatus;
    private generateCode;
}
