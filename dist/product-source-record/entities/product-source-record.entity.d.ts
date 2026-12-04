export declare class ProductSourceRecord {
    id: number;
    value: string;
    name: string;
    code: string;
    brand_name: string;
    description: string;
    country: string;
    product_type: string;
    equipment: string;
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
    price: number | null;
    specifications: {
        name: string;
        value: string;
    }[];
    categories: {
        category_id: number | null;
        create_categories: {
            name: string;
            parent_id: number | null;
        }[];
    } | null;
    createdAt: Date;
    updatedAt: Date | null;
}
