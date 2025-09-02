import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Model } from 'mongoose';
import { Product } from './Schemas/product.schema';
export declare class ProductosService {
    private readonly productosModelo;
    constructor(productosModelo: Model<Product>);
    addProduct(createProductoDto: CreateProductoDto): Promise<import("mongoose").Document<unknown, {}, Product, {}, {}> & Product & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    altaDeProductos(): boolean;
    findAll(): Promise<(import("mongoose").FlattenMaps<{
        title: string;
        price: number;
        stock?: number | undefined;
        descrip: string;
    }> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    findOne(id: number): string;
    update(id: number, updateProductoDto: UpdateProductoDto): string;
    remove(id: number): string;
}
