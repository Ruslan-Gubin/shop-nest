export declare class CreatePhotoDto {
    url: string;
    parent_type: string;
    parent_id: number;
}
export declare class CreatePhotoAndPositionDto extends CreatePhotoDto {
    position: number;
}
