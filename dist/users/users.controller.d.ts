import { User } from "src/users/entities/user.entity";
import { UsersService } from "./users.service";
import { ResponseData } from "src/helpers/response";
import { CurrentStrategyUser } from "src/auth/types/current-user";
import { UpdateUserDto } from "./dto/update-user-dto";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { UpdatePasswordDto } from "./dto/update-password.dto";
import { Photo } from "src/photo/entities/photo.entity";
import { CreateUserDto } from "./dto/create-user.dto";
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(payload: CreateUserDto): Promise<ResponseData<User | null>>;
    getAllUsers(page: string, limit: string, name: string): Promise<ResponseData<{
        users: Omit<User, "password" | "refresh">[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    getMe(user?: CurrentStrategyUser): Promise<ResponseData<(Pick<User, "id" | "name" | "phone" | "email" | "role"> & {
        photo: Photo | null;
        has_password: boolean;
    }) | null>>;
    upsertAvatar(file: Express.Multer.File, user: CurrentStrategyUser): Promise<ResponseData<Photo | null>>;
    removeAvatar(user: CurrentStrategyUser): Promise<ResponseData<null>>;
    findOne(id: string): Promise<ResponseData<Omit<User, "password" | "refresh"> | null>>;
    updateProfile(payload: UpdateProfileDto, user: CurrentStrategyUser): Promise<ResponseData<null>>;
    updatePassword(payload: UpdatePasswordDto, user: CurrentStrategyUser): Promise<ResponseData<null>>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<ResponseData<null>>;
    delete(id: string, user: CurrentStrategyUser): Promise<ResponseData<null>>;
}
