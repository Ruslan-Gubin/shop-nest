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
exports.CategoryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const category_entity_1 = require("./entities/category.entity");
let CategoryService = class CategoryService {
    categoryRepository;
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
    }
    async findAll() {
        return this.categoryRepository
            .find({
            order: { position: "ASC", created_at: "ASC" },
        })
            .catch((error) => {
            throw `Не удалось получить список категорий, ${error.message}`;
        });
    }
    async findAllAvailableCategories(role) {
        const priceCondition = role === "admin" || role === "moderator" || role === "wholesaler"
            ? `SELECT 1 FROM product_price price
         WHERE price.product_id = p.id AND price.price > 0`
            : `SELECT 1 FROM product_price price
         INNER JOIN price_type type ON type.id = price.price_type_id
         WHERE price.product_id = p.id
           AND price.price > 0
           AND type."isPublic" = true`;
        return await this.categoryRepository
            .query(`
        WITH RECURSIVE subtree AS (
            SELECT id, id AS root_id
            FROM category

            UNION ALL

            SELECT c.id, s.root_id
            FROM category c
            JOIN subtree s ON s.id = c.parent_id
          )
          SELECT c.*
          FROM category c
          WHERE c.id IN (
            SELECT s.root_id
            FROM subtree s
            JOIN product p ON p.category_id = s.id
            WHERE EXISTS (
              SELECT 1 FROM product_stock stock
              WHERE stock.product_id = p.id
                AND (stock.quantity - stock.reserved > 0 OR stock.in_stock)
            )
            AND EXISTS (
              ${priceCondition}
            )
          )
          ORDER BY c.name
    `)
            .catch((error) => {
            throw `Не удалось получить все доступные категории, ${error}`;
        });
    }
    async findCategoriesWithProducts(role) {
        const categories = await this.findAllAvailableCategories(role);
        return await this.sortedCategories(categories);
    }
    async getFullPathFromCategory(id) {
        const categories = [];
        let currentId = id;
        while (currentId) {
            const category = await this.categoryRepository.findOneBy({
                id: currentId,
            });
            if (!category)
                break;
            categories.unshift(category);
            if (!category.parent_id)
                break;
            currentId = category.parent_id;
        }
        return categories;
    }
    async getCategoryAndAllChildrenIds(parentId) {
        return await this.categoryRepository
            .query(`
    WITH RECURSIVE category_tree AS (
      SELECT id, position FROM category WHERE id = $1
      UNION ALL
      SELECT c.id, c.position FROM category c
      INNER JOIN category_tree ct ON c.parent_id = ct.id
    )
    SELECT id FROM category_tree
    ORDER BY position
             `, [parentId])
            .then((response) => {
            return response.map((category) => category.id);
        })
            .catch((error) => {
            throw `Не удалось получить список ID всех категорий которые входят в указанной, ${error.message}`;
        });
    }
    async create(createCategoryDto) {
        return this.categoryRepository.save(createCategoryDto).catch((error) => {
            throw `Не удалось добавить категорию, ${error.message}`;
        });
    }
    async getCategory(id) {
        return this.categoryRepository.findOneBy({ id }).catch((error) => {
            throw `Не удалось получить категорию, ${error.message}`;
        });
    }
    async sortedCategories(categories) {
        const map = new Map();
        const roots = [];
        for (const cat of categories) {
            map.set(cat.id, { ...cat, children: [] });
        }
        for (const cat of categories) {
            const node = map.get(cat.id);
            if (!node) {
                continue;
            }
            if (cat.parent_id === null) {
                roots.push(node);
            }
            else {
                const parent = map.get(cat.parent_id);
                if (parent) {
                    parent.children.push(node);
                }
                else {
                    roots.push(node);
                }
            }
        }
        for (const category of map.values()) {
            if (category.children.length > 0) {
                await this.updateCategoriesGroupPosition(category.children);
            }
        }
        return await this.updateCategoriesGroupPosition(roots);
    }
    async updateCategoriesGroupPosition(childrenList) {
        childrenList.sort((a, b) => {
            if (a.position !== b.position) {
                return a.position - b.position;
            }
            else {
                const aUpdate = a.updated_at ? new Date(a.updated_at).getTime() : 0;
                const bUpdate = b.updated_at ? new Date(b.updated_at).getTime() : 0;
                if (aUpdate || bUpdate) {
                    return bUpdate - aUpdate;
                }
                else {
                    return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
                }
            }
        });
        const isNeedChange = this.checkIsNeedUpdatePosition(childrenList);
        if (isNeedChange) {
            for (let i = 0; i < childrenList.length; i++) {
                const category = childrenList[i];
                const position = i + 1;
                category.position = position;
                await this.changePosition(category.id, position);
            }
        }
        return childrenList;
    }
    async changePosition(id, position) {
        return this.categoryRepository
            .update(id, {
            position,
        })
            .catch((error) => {
            throw `Не удалось изменить позицию, ${error.message}`;
        });
    }
    checkIsNeedUpdatePosition(categories) {
        let need = false;
        for (let i = 0; i < categories.length; i++) {
            if (categories[i].position !== i + 1) {
                need = true;
                break;
            }
        }
        return need;
    }
    async update(id, updateCategoryDto) {
        return this.categoryRepository
            .update(id, {
            ...updateCategoryDto,
        })
            .catch((error) => {
            throw `Не удалось изменить категорию, ${error.message}`;
        });
    }
    async updatePosition(id, updatePositionCategoryDto) {
        return this.categoryRepository
            .update(id, {
            ...updatePositionCategoryDto,
        })
            .catch((error) => {
            throw `Не удалось изменить позицию категории, ${error.message}`;
        });
    }
    async delete(id) {
        await this.categoryRepository.delete(id).catch((error) => {
            throw `Не удалось удалить категорию, ${error.message}`;
        });
    }
    async changeChildrenParentId(parent_id, new_parent_id) {
        const categoriesNeedUpdate = await this.getChildren(parent_id, "user");
        if (categoriesNeedUpdate.length === 0)
            return;
        const newParentCategories = await this.getChildren(new_parent_id, "user");
        const parentLength = newParentCategories.length;
        for (let i = 0; i < categoriesNeedUpdate.length; i++) {
            const category = categoriesNeedUpdate[i];
            const position = parentLength + 1;
            await this.changeParent(category.id, new_parent_id);
            await this.changePosition(category.id, position);
        }
    }
    async getChildren(parent_id, role) {
        const priceCondition = role === "admin" || role === "moderator" || role === "wholesaler"
            ? `SELECT 1 FROM product_price price
         WHERE price.product_id = p.id AND price.price > 0`
            : `SELECT 1 FROM product_price price
         INNER JOIN price_type type ON type.id = price.price_type_id
         WHERE price.product_id = p.id
           AND price.price > 0
           AND type."isPublic" = true`;
        const parentFilter = parent_id === null ? "c.parent_id IS NULL" : "c.parent_id = $1";
        const params = parent_id === null ? [] : [parent_id];
        const categories = await this.categoryRepository
            .query(`
          WITH RECURSIVE subtree AS (
            SELECT id, id AS root_id
            FROM category
            UNION ALL
            SELECT ch.id, s.root_id
            FROM category ch
            JOIN subtree s ON s.id = ch.parent_id
          )
          SELECT c.*
          FROM category c
          WHERE ${parentFilter}
            AND c.id IN (
              SELECT s.root_id
              FROM subtree s
              JOIN product p ON p.category_id = s.id
              WHERE EXISTS (
                SELECT 1 FROM product_stock stock
                WHERE stock.product_id = p.id
                  AND (stock.quantity - stock.reserved > 0 OR stock.in_stock)
              )
              AND EXISTS (
                ${priceCondition}
              )
            )
          ORDER BY c.position
    `, params)
            .catch((error) => {
            throw `Не удалось получить список подкатегорий, ${error.message}`;
        });
        return categories;
    }
    async changeParent(id, parent_id) {
        return this.categoryRepository
            .update(id, {
            parent_id,
        })
            .catch((error) => {
            throw `Не удалось изменить категорию, ${error.message}`;
        });
    }
    async validateCategoryChain(categories) {
        let isValid = Array.isArray(categories) && categories.length > 0;
        if (isValid) {
            for (let i = 0; i < categories.length; i++) {
                const category = categories[i];
                const name = Object.hasOwn(category, "name") &&
                    typeof category?.name === "string" &&
                    category.name.trim().length >= 2
                    ? category?.name?.trim()
                    : "";
                if (!name) {
                    isValid = false;
                    break;
                }
                const parent_id = Object.hasOwn(category, "parent_id") &&
                    typeof category?.parent_id === "number" &&
                    !Number.isNaN(Number(category?.parent_id)) &&
                    category?.parent_id > 0
                    ? Number(category?.parent_id)
                    : 0;
                if (parent_id) {
                    const existing = await this.categoryRepository.findOneBy({
                        name,
                        parent_id,
                    });
                    const parent = await this.categoryRepository.findOneBy({
                        id: parent_id,
                    });
                    if (existing || !parent) {
                        isValid = false;
                        break;
                    }
                }
            }
        }
        return isValid;
    }
    async applySuggestCategory(create_categories) {
        const isValidChainCategory = await this.validateCategoryChain(create_categories);
        if (!isValidChainCategory) {
            throw "Не удалось добавить категорию, не валидный список категорий";
        }
        let lastCreatedId = null;
        for (let i = 0; i < create_categories.length; i++) {
            const category = create_categories[i];
            const parentId = i === 0
                ? typeof category.parent_id === "number" && category.parent_id > 0
                    ? category.parent_id
                    : null
                : lastCreatedId;
            const parentChildren = await this.getChildren(parentId, "user");
            const newCategory = await this.create({
                name: category.name.trim(),
                parent_id: parentId,
                position: parentChildren ? parentChildren.length + 1 : 1,
            });
            lastCreatedId = newCategory.id;
        }
        return lastCreatedId;
    }
};
exports.CategoryService = CategoryService;
exports.CategoryService = CategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __metadata("design:paramtypes", [Function])
], CategoryService);
//# sourceMappingURL=category.service.js.map