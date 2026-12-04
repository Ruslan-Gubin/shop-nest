import { User } from 'src/users/entities/user.entity';
export declare class CartDiscount {
    id: number;
    name: string;
    min_sum: number;
    percent: number;
    apply_to: string;
    is_active: boolean;
    createdBy: User;
    created_user_id: number | null;
    created_at: Date;
    updated_at: Date | null;
}
