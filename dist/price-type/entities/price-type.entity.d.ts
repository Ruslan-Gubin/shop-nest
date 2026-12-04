import { User } from 'src/users/entities/user.entity';
export declare class PriceType {
    id: number;
    isPublic: boolean;
    minQuantity: number;
    createdBy: User;
    created_user_id: number | null;
    name: string;
    description: string;
    created_at: Date;
    updated_at: Date | null;
}
