type ErrorItem = {
    key: string;
    message: string;
};
export interface ResponseData<T> {
    data: T | null;
    status: 'success' | 'error';
    message: string;
    errors: ErrorItem[];
}
export declare const responseData: <T>(data: T | null, status: "success" | "error", errors: ErrorItem[], messageText?: string | Error) => ResponseData<T | null>;
export {};
