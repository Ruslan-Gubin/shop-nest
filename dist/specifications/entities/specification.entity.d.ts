import { User } from 'src/users/entities/user.entity';
export type SpecificationType = 'text' | 'color' | 'number';
export declare class Specification {
    id: number;
    name: string;
    type: SpecificationType;
    createdBy: User;
    created_user_id: number | null;
    created_at: Date;
    updated_at: Date | null;
}
