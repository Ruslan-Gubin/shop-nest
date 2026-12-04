import { SpecificationType } from '../entities/specification.entity';
export declare class CreateSpecificationDto {
    name: string;
    type: SpecificationType;
    created_user_id?: number;
}
