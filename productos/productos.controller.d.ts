import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
export declare class ProductosController {
    private readonly productosService;
    constructor(productosService: ProductosService);
    altaProductos(createProductoDto: CreateProductoDto): Promise<import("mongoose").Document<unknown, {}, import("./Schemas/product.schema").Product, {}, {}> & import("./Schemas/product.schema").Product & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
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
    findOne(id: string): string;
    update(id: string, updateProductoDto: UpdateProductoDto): string;
    remove(id: string): string;
}
