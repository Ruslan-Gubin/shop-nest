import { type Repository } from 'typeorm';
import { Payment, PaymentStatus } from './entities/payment.entity';
import { PsbPaymentStatusResult, PsbSbpService } from 'src/psb/psb.service';
export declare class PaymentsService {
    private readonly paymentsRepository;
    private readonly psbService;
    constructor(paymentsRepository: Repository<Payment>, psbService: PsbSbpService);
    createPaymentFromOrder(order_id: number, amount: number, order_number: string): Promise<Payment>;
    refund(order_id: number, amount: number): Promise<{
        result: string;
        message: string;
    }>;
    findByOrder(order_id: number): Promise<Payment>;
    checkBankPayment(qr_id: string, id: number, prevStatus: PaymentStatus, prevErrorMessage: string): Promise<PsbPaymentStatusResult>;
}
