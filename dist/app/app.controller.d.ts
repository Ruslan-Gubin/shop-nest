import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): string;
    connect(): Promise<{
        status: string;
        data: null;
        message: string;
    }>;
}
