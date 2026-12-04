import { AuthService } from "./auth.service";
import { Tokens } from "./types/tokens.type";
import { SignInDto } from "./dto/sign-in.dto";
import { SignInPhoneDto } from "./dto/sign-in-phone.dto";
import { ResponseData } from "src/helpers/response";
import { CurrentStrategyUser } from "./types/current-user";
import { CreateUserDto } from "src/users/dto/create-user.dto";
import { UsersService } from "src/users/users.service";
import { VerifyOtpDto } from "src/sms/dto/verify-otp.dto";
export declare class AuthController {
    private readonly authService;
    private usersService;
    constructor(authService: AuthService, usersService: UsersService);
    signUp(payload: CreateUserDto): Promise<ResponseData<Tokens | null>>;
    signIn(data: SignInDto): Promise<ResponseData<Tokens | null>>;
    signInByPhone(data: SignInPhoneDto): Promise<ResponseData<Tokens | null>>;
    logout(user: CurrentStrategyUser): Promise<ResponseData<null>>;
    refreshToken(user: CurrentStrategyUser): Promise<ResponseData<Tokens | null>>;
    verifyOtp(dto: VerifyOtpDto): Promise<ResponseData<Tokens | null>>;
}
