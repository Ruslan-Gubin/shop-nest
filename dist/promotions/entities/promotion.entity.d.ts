import { User } from 'src/users/entities/user.entity';
export declare class Promotion {
    id: number;
    name: string;
    description: string;
    percent: number;
    date_from: Date;
    date_to: Date;
    is_active: boolean;
    createdBy: User;
    created_user_id: number | null;
    created_at: Date;
    updated_at: Date | null;
}
