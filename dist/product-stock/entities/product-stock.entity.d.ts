import { Product } from '../../product/entities/product.entity';
import { Warehouse } from '../../warehouse/entities/warehouse.entity';
export declare class ProductStock {
    id: number;
    warehouse: Warehouse;
    product: Product;
    quantity: number;
    reserved: number;
    in_stock: boolean;
    created_at: Date;
    updated_at: Date | null;
}
