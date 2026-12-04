import { type FitEnum } from "sharp";
type SaveImageOptions = {
    folder: string;
    width?: number;
    height?: number;
    fit?: keyof FitEnum;
    quality?: number;
    withoutEnlargement?: boolean;
};
export declare class StorageService {
    private readonly uploadsRoot;
    saveImage(file: Express.Multer.File, options: SaveImageOptions): Promise<string>;
    deleteByUrl(url?: string | null): Promise<void>;
    private isExistingFile;
}
export {};
