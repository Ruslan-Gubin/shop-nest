import { type Repository } from 'typeorm';
import { UpdateSearchDto } from './dto/update-search.dto';
import { Search } from './entities/search.entity';
export declare class SearchService {
    private searchRepository;
    constructor(searchRepository: Repository<Search>);
    getSuggestions(text: string, limit: number): Promise<Search[]>;
    updateOrCreate(updateDto: UpdateSearchDto): Promise<string>;
    private isGarbage;
    getPopular(limit: number): Promise<Search[]>;
    findAll(page: string, limit: string, text?: string): Promise<Search[]>;
    getTotalCount(text?: string): Promise<number>;
    remove(id: number): Promise<void>;
}
