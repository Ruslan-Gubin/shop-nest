import { SpecificationsService } from './specifications.service';
import { ResponseData } from 'src/helpers/response';
import { Specification } from './entities/specification.entity';
import { CreateSpecificationDto } from './dto/create-specification.dto';
import type { CurrentStrategyUser } from 'src/auth/types/current-user';
export declare class SpecificationsController {
    private readonly specificationsService;
    constructor(specificationsService: SpecificationsService);
    create(createSpecificationDto: CreateSpecificationDto, user: CurrentStrategyUser): Promise<ResponseData<Specification | null>>;
    findAll(page: string, limit: string, name: string): Promise<ResponseData<{
        specifications: Specification[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findAllMy(user: CurrentStrategyUser, page: string, limit: string, name: string): Promise<ResponseData<{
        specifications: Specification[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    findOne(id: string): Promise<ResponseData<Specification | null>>;
    update(id: string, updateSpecificationDto: CreateSpecificationDto): Promise<ResponseData<null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
