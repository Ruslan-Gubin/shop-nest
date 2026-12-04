import { type Repository } from "typeorm";
import { CreatePhotoAndPositionDto, CreatePhotoDto } from "./dto/create-photo.dto";
import { UpdatePhotoDto } from "./dto/update-photo.dto";
import { Photo } from "./entities/photo.entity";
import { StorageService } from "src/storage/storage.service";
export declare class PhotoService {
    private photoRepository;
    private readonly storageService;
    constructor(photoRepository: Repository<Photo>, storageService: StorageService);
    create(createPhotoDto: CreatePhotoDto): Promise<{
        position: number;
        url: string;
        parent_type: string;
        parent_id: number;
    } & Photo>;
    private getNextPosition;
    createAndSetPosition(createPhotoDto: CreatePhotoAndPositionDto): Promise<CreatePhotoAndPositionDto & Photo>;
    findAll(parent_type?: string, parent_id?: number): Promise<Photo[]>;
    findByParent(parentType: string, parentId: number): Promise<Photo[]>;
    findForParents(parentType: string, parentIds: number[]): Promise<Photo[]>;
    findOne(id: number): Promise<Photo | null>;
    update(id: number, updatePhotoDto: UpdatePhotoDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<void>;
    deleteByParent(parentType: string, parentId: number): Promise<void>;
}
