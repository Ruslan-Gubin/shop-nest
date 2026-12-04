import { PaymentsService } from './payments.service';
import { Payment } from './entities/payment.entity';
import { ResponseData } from 'src/helpers/response';
import { RefundPaymentDto } from './dto/refund-payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    findByOrder(order_id: string): Promise<ResponseData<Payment | null>>;
    refund(order_id: string, payload: RefundPaymentDto): Promise<ResponseData<Payment | null>>;
    testCreate(order_id: string): Promise<ResponseData<Payment | null>>;
}
