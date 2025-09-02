"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductosService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("mongoose");
const product_schema_1 = require("./Schemas/product.schema");
const mongoose_2 = require("@nestjs/mongoose");
let ProductosService = class ProductosService {
    productosModelo;
    constructor(productosModelo) {
        this.productosModelo = productosModelo;
    }
    addProduct(createProductoDto) {
        return this.productosModelo.create(createProductoDto);
    }
    altaDeProductos() {
        return false;
    }
    async findAll() {
        return this.productosModelo.find().lean();
    }
    findOne(id) {
        return `This action returns a #${id} producto`;
    }
    update(id, updateProductoDto) {
        return `This action updates a #${id} producto`;
    }
    remove(id) {
        return `This action removes a #${id} producto`;
    }
};
exports.ProductosService = ProductosService;
exports.ProductosService = ProductosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_1.Model])
], ProductosService);
//# sourceMappingURL=productos.service.js.map