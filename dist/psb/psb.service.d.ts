export interface PsbCreatePaymentResult {
    qr_id: string;
    qr_data: string;
    qr_psb_id: string;
}
export interface PsbPaymentStatusResult {
    status: "pending" | "paid" | "rejected" | "processing";
    sbp_tran_id: string | null;
}
export declare class PsbSbpService {
    private readonly logger;
    private readonly BASE_URL;
    private readonly TERMINAL;
    private readonly MERCHANT;
    private readonly MERCH_NAME;
    private readonly KEY_COMP1;
    private readonly KEY_COMP2;
    private readonly BACKREF_URL;
    private readonly NOTIFY_URL;
    private sbpId;
    private sbpAccountNumber;
    private sbpMerchant;
    ensureSbpParams(): Promise<void>;
    createPayment(amount: number, orderNumber: string, description: string, email?: string): Promise<PsbCreatePaymentResult>;
    getStatus(qrId: string): Promise<PsbPaymentStatusResult>;
    handleCallback(body: Record<string, string>): {
        orderNumber: string;
        amount: number;
        qrId: string;
        sbpTranId: string;
    };
    refund(sbpTranId: string, amount: number): Promise<{
        result: string;
        message: string;
    }>;
    private signPsb;
    private verifyBankSign;
    private postPSB;
}
