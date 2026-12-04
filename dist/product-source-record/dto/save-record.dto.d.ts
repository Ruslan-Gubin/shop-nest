declare class SpecificationItem {
    name: string;
    value: string;
}
declare class CreateCategoriesItem {
    name: string;
    parent_id: number | null;
}
export declare class RecordCategories {
    category_id: number | null;
    create_categories: CreateCategoriesItem[];
}
export declare class SaveGeneratedRecordDto {
    value: string;
    name: string;
    description: string;
    code: string;
    product_type: string;
    brand_name: string;
    country: string;
    equipment: string;
    price: number | null;
    weight: number | null;
    height: number | null;
    length: number | null;
    width: number | null;
    seo_title: string;
    seo_description: string;
    slug: string;
    og_title: string;
    og_description: string;
    og_type: string;
    keywords: string;
    specifications: SpecificationItem[];
    categories: RecordCategories;
}
export {};
