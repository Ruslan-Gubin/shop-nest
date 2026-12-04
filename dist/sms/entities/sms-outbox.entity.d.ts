export declare const SMS_ERROR_STATUSES: SmsOutboxStatus[];
export type SmsOutboxStatus = 'pending' | 'in_work' | 'delivered' | 'failed' | 'failed_no_balance' | 'failed_invalid_number' | 'failed_gateway';
export declare class SmsOutbox {
    id: number;
    phone: string;
    code_hash: string;
    message_text: string;
    status: SmsOutboxStatus;
    verify_attempts: number;
    sender_phones: string[];
    device_id: string;
    created_at: Date;
    updated_at: Date;
}
