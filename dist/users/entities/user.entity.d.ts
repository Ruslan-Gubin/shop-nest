import { Photo } from 'src/photo/entities/photo.entity';
export type UserRole = 'user' | 'admin' | 'moderator' | 'wholesaler';
export declare class User {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    refresh: string;
    password: string;
    department_id: number | null;
    role: UserRole;
    photo?: Photo | null;
    created_at: Date;
    updated_at: Date | null;
}
