import { ResponseData } from 'src/helpers/response';
import { SmsOutbox } from './entities/sms-outbox.entity';
import { SmsService } from './sms.service';
import { GetOutboxDto } from './dto/get-outbox.dto';
import { MarkFailedDto } from './dto/mark-failed.dto';
import { RequestOtpDto } from './dto/request-otp.dto';
export declare class SmsController {
    private readonly smsService;
    constructor(smsService: SmsService);
    requestOtp(dto: RequestOtpDto): Promise<ResponseData<{
        phone: string;
        device_id: string;
    } | null>>;
    getOutbox(dto: GetOutboxDto): Promise<ResponseData<SmsOutbox | null>>;
    canSendSms(): ResponseData<boolean | null>;
    markDelivered(id: number): Promise<ResponseData<SmsOutbox | null>>;
    markFailed(id: number, dto: MarkFailedDto): Promise<ResponseData<SmsOutbox | null>>;
}
