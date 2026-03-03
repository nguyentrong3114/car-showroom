import { Model, Document, UpdateQuery, SaveOptions, QueryOptions } from "mongoose";

/**
 * Base Repository cho Mongoose (Backend)
 * Gói gọn các tác vụ CRUD thông dụng để tái sử dụng trên mọi model.
 */
export class MongooseBaseRepository<T extends Document | any> {
    protected model: Model<T>;

    constructor(model: Model<T>) {
        this.model = model;
    }

    /**
     * Tạo 1 document mới
     */
    async create(data: Partial<T>, options?: SaveOptions): Promise<any> {
        const newDoc = new this.model(data);
        return await newDoc.save(options as any);
    }

    /**
     * Lấy danh sách nhiều documents. Có hỗ trợ filter, select, populate, sort
     */
    async find(
        filter: Record<string, any> = {},
        options: {
            select?: string | string[];
            sort?: any;
            limit?: number;
            skip?: number;
            populate?: string | any[];
        } = {}
    ): Promise<T[]> {
        let query = this.model.find(filter);

        if (options.select) query = query.select(options.select);
        if (options.sort) query = query.sort(options.sort);
        if (options.skip) query = query.skip(options.skip);
        if (options.limit) query = query.limit(options.limit);
        if (options.populate) {
            if (Array.isArray(options.populate)) {
                options.populate.forEach((pop) => {
                    query = query.populate(pop);
                });
            } else {
                query = query.populate(options.populate);
            }
        }

        return await query.exec();
    }

    /**
     * Lấy 1 document dựa vào ID
     */
    async findById(id: string, select?: string, populate?: string | any[]): Promise<T | null> {
        let query = this.model.findById(id);

        if (select) query = query.select(select);
        if (populate) {
            if (Array.isArray(populate)) {
                populate.forEach((pop) => { query = query.populate(pop) });
            } else {
                query = query.populate(populate);
            }
        }

        return await query.exec();
    }

    /**
     * Lấy 1 document bất kì thỏa mãn filter
     */
    async findOne(filter: Record<string, any>, select?: string): Promise<T | null> {
        let query = this.model.findOne(filter);
        if (select) query = query.select(select);
        return await query.exec();
    }

    /**
     * Update 1 document bằng ID
     */
    async updateById(id: string, data: UpdateQuery<T>, options: QueryOptions = { new: true }): Promise<T | null> {
        return await this.model.findByIdAndUpdate(id, data, options).exec();
    }

    /**
     * Update document đầu tiên thỏa mãn filter
     */
    async updateOne(filter: Record<string, any>, data: UpdateQuery<T>, options: QueryOptions = { new: true }): Promise<T | null> {
        return await this.model.findOneAndUpdate(filter, data, options).exec();
    }

    /**
     * Delete 1 document bằng ID
     */
    async deleteById(id: string): Promise<T | null> {
        return await this.model.findByIdAndDelete(id).exec();
    }

    /**
     * Xóa toàn bộ tài liệu dựa trên filter
     */
    async deleteMany(filter: Record<string, any>): Promise<number> {
        const res = await this.model.deleteMany(filter).exec();
        return res.deletedCount || 0;
    }

    /**
     * Count documents
     */
    async count(filter: Record<string, any> = {}): Promise<number> {
        return await this.model.countDocuments(filter).exec();
    }
}
