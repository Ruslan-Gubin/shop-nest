import { User } from 'src/users/entities/user.entity';
export declare class Category {
    id: number;
    parent_id: number | null;
    position: number;
    moderated: boolean;
    is_active: boolean;
    createdBy: User;
    created_user_id: number | null;
    name: string;
    description: string;
    product_count: number;
    image: string;
    created_at: Date;
    updated_at: Date | null;
}
