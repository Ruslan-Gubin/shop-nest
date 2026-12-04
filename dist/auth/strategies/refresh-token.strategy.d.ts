import type { Request } from 'express';
import { CurrentStrategyUser } from '../types/current-user';
declare const RefreshTokenStrategy_base: new (...args: any) => any;
export declare class RefreshTokenStrategy extends RefreshTokenStrategy_base {
    constructor();
    validate(req: Request, payload: CurrentStrategyUser): Promise<{
        sub: number;
        password: string;
        iat: number;
        exp: number;
        refresh: string;
        role: string;
        email: string;
        name: string;
    }>;
}
export {};
