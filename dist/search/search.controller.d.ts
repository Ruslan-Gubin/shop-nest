import { SearchService } from './search.service';
import { ResponseData } from 'src/helpers/response';
import { Search } from './entities/search.entity';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    suggest(text: string, limit?: number): Promise<ResponseData<Search[] | null>>;
    popular(limit?: number): Promise<ResponseData<Search[] | null>>;
    findAll(page: string, limit: string, text?: string): Promise<ResponseData<{
        queries: Search[];
        totalCount: number;
        paginationPage: string;
    } | null>>;
    remove(id: string): Promise<ResponseData<null>>;
}
