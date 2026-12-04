import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import type { SignInDto } from './dto/sign-in.dto';
import type { SignInPhoneDto } from './dto/sign-in-phone.dto';
import type { Tokens } from './types/tokens.type';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { SmsService } from 'src/sms/sms.service';
import { VerifyOtpDto } from 'src/sms/dto/verify-otp.dto';
export declare class AuthService {
    private readonly jwt;
    private usersService;
    private readonly smsService;
    constructor(jwt: JwtService, usersService: UsersService, smsService: SmsService);
    signUp(createUserDto: CreateUserDto): Promise<Tokens>;
    signIn(data: SignInDto): Promise<Tokens | null>;
    signInByPhone(data: SignInPhoneDto): Promise<Tokens | null>;
    logout(id: number): Promise<import("typeorm").UpdateResult>;
    refreshToken(id: number, refresh: string): Promise<Tokens | null>;
    private hash;
    private getAccessAndRefreshToken;
    private generateTokens;
    private getHashedRefreshToken;
    verifyOtp(dto: VerifyOtpDto): Promise<Tokens>;
    private updateRefreshToken;
}
