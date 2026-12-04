import { PhotoService } from './photo.service';
import { ResponseData } from 'src/helpers/response';
import { Photo } from './entities/photo.entity';
import { CreatePhotoAndPositionDto } from './dto/create-photo.dto';
import { UpdatePhotoDto } from './dto/update-photo.dto';
export declare class PhotoController {
    private readonly photoService;
    constructor(photoService: PhotoService);
    create(createPhotoDto: CreatePhotoAndPositionDto): Promise<ResponseData<Photo | null>>;
    findAll(parent_type?: string, parent_id?: string): Promise<ResponseData<Photo[] | null>>;
    findOne(id: string): Promise<ResponseData<Photo | null>>;
    update(id: string, updatePhotoDto: UpdatePhotoDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
