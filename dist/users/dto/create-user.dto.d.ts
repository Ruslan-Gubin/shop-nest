import { UserRole } from "../entities/user.entity";
export declare class CreateUserDto {
    name: string;
    email: string | null;
    password: string;
    phone: string;
    role: UserRole;
    refresh: string;
}
