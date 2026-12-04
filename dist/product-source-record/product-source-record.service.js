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
exports.ProductSourceRecordService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_source_record_entity_1 = require("./entities/product-source-record.entity");
const product_service_1 = require("../product/product.service");
const product_price_service_1 = require("../product-price/product-price.service");
const price_type_service_1 = require("../price-type/price-type.service");
const product_specification_service_1 = require("../product-specification/product-specification.service");
const specifications_service_1 = require("../specifications/specifications.service");
const category_service_1 = require("../category/category.service");
let ProductSourceRecordService = class ProductSourceRecordService {
    productSourceRecordRepository;
    productService;
    productPriceService;
    priceTypeService;
    productSpecificationService;
    specificationsService;
    categoryService;
    constructor(productSourceRecordRepository, productService, productPriceService, priceTypeService, productSpecificationService, specificationsService, categoryService) {
        this.productSourceRecordRepository = productSourceRecordRepository;
        this.productService = productService;
        this.productPriceService = productPriceService;
        this.priceTypeService = priceTypeService;
        this.productSpecificationService = productSpecificationService;
        this.specificationsService = specificationsService;
        this.categoryService = categoryService;
    }
    async createProductFromRecord(payload) {
        const record = await this.findRecord(payload.barcode);
        if (!record) {
            throw `Не найдена запись для штрих-кода ${payload.barcode}. Сначала сгенерируйте данные о товаре`;
        }
        const existingProduct = await this.productService.findByCode(payload.barcode);
        if (existingProduct) {
            throw `Товар с штрих-кодом ${payload.barcode} уже существует (ID: ${existingProduct.id})`;
        }
        const createProductDto = {
            category_id: null,
            purchase_price: 0,
            name: record.name || "",
            code: payload.barcode,
            description: record.description || "",
            product_type: record.product_type || "",
            equipment: record.equipment || "",
            country: record.country || "",
            brand_name: record.brand_name || "",
            weight: record.weight,
            height: record.height,
            length: record.length,
            width: record.width,
            seo_title: record.seo_title,
            seo_description: record.seo_description,
            slug: record.slug,
            og_title: record.og_title,
            og_description: record.og_description,
            og_type: record.og_type,
            keywords: record.keywords,
        };
        const product = await this.productService.create(createProductDto);
        if (!product) {
            throw `Не удалось добавить новый товар`;
        }
        if (record.categories) {
            const category_id = await this.resolveCategory(record.categories);
            if (category_id)
                await this.productService.update(product.id, { category_id });
        }
        if (record.price && product && product.id) {
            const priceTypes = await this.priceTypeService.getAll();
            for (let i = 0; i < priceTypes.length; i++) {
                await this.productPriceService.create({
                    product_id: product.id,
                    price_type_id: priceTypes[i].id,
                    price: record.price,
                });
            }
        }
        const specifications = Array.isArray(record.specifications) ? record.specifications : [];
        for (let i = 0; i < specifications.length; i++) {
            const specification = specifications[i];
            if (!Object.hasOwn(specification, "name") || !Object.hasOwn(specification, "value"))
                continue;
            if (specification.name.length > 0 && specification.value.length > 0) {
                let findCreateSpecification = await this.specificationsService.findByName(specification.name);
                if (!findCreateSpecification) {
                    findCreateSpecification = await this.specificationsService.create({
                        name: specification.name,
                        type: "text",
                    });
                }
                if (findCreateSpecification) {
                    await this.productSpecificationService.create({
                        product_id: product.id,
                        specification_id: findCreateSpecification.id,
                        value: specification.value,
                    });
                }
            }
        }
        return product;
    }
    async resolveCategory(categories) {
        let result = null;
        if (typeof categories !== "object") {
            return result;
        }
        const category_id = Object.hasOwn(categories, "category_id") &&
            typeof categories?.category_id === "number" &&
            categories?.category_id > 0
            ? categories?.category_id
            : null;
        const create_categories = Object.hasOwn(categories, "create_categories") && Array.isArray(categories?.create_categories)
            ? categories?.create_categories
            : [];
        if (category_id) {
            result = category_id;
        }
        else if (create_categories.length > 0) {
            const isValidChainCategory = await this.categoryService.validateCategoryChain(create_categories);
            if (isValidChainCategory) {
                let lastCreatedId = null;
                for (let i = 0; i < create_categories.length; i++) {
                    const category = create_categories[i];
                    const parentId = i === 0
                        ? typeof category.parent_id === "number" && category.parent_id > 0
                            ? category.parent_id
                            : null
                        : lastCreatedId;
                    const parentChildren = await this.categoryService.getChildren(parentId, "admin");
                    const newCategory = await this.categoryService.create({
                        name: category.name.trim(),
                        parent_id: parentId,
                        position: parentChildren ? parentChildren.length + 1 : 1,
                    });
                    lastCreatedId = newCategory.id;
                }
                result = lastCreatedId;
            }
        }
        return result;
    }
    async checkImportItems(items) {
        const result = {};
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const value = item?.barcode?.trim() || item?.name?.trim();
            let status = "empty";
            let product_id = null;
            if (!value) {
                status = "empty";
            }
            else {
                const record = await this.productSourceRecordRepository.findOne({
                    where: { value },
                });
                if (!record) {
                    status = "empty";
                }
                else {
                    const product = await this.productService.findByCode(item.barcode);
                    product_id = product ? product.id : null;
                    status = product ? "completed" : "record";
                }
                result[item.id] = { status, product_id };
            }
        }
        return result;
    }
    async saveGeneratedRecord(payload) {
        const record = await this.findRecord(payload.value);
        if (record) {
            await this.productSourceRecordRepository.update(record.id, payload).catch((error) => {
                throw `Не удалось обновить запись о товаре, ${error}`;
            });
            return await this.findRecord(payload.value);
        }
        else {
            const newRecord = await this.productSourceRecordRepository.save(payload).catch((error) => {
                throw `Не удалось сохранить запись товара, ${error}`;
            });
            return newRecord;
        }
    }
    async findRecord(value) {
        return this.productSourceRecordRepository
            .findOne({
            where: { value },
        })
            .catch((error) => {
            throw `Не удалось получить запись ${error}`;
        });
    }
};
exports.ProductSourceRecordService = ProductSourceRecordService;
exports.ProductSourceRecordService = ProductSourceRecordService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_source_record_entity_1.ProductSourceRecord)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        product_service_1.ProductService,
        product_price_service_1.ProductPriceService,
        price_type_service_1.PriceTypeService,
        product_specification_service_1.ProductSpecificationService,
        specifications_service_1.SpecificationsService,
        category_service_1.CategoryService])
], ProductSourceRecordService);
//# sourceMappingURL=product-source-record.service.js.map