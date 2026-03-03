import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "@/lib/db";
import type { Car, CreateCarInput, UpdateCarInput } from "@/lib/models";

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

export const cars = {
    async findById(id: string): Promise<Car | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Car>>("cars");
        const doc = await col.findOne({ _id: oid } as Filter<Doc<Car>>);
        return doc ? fromDoc<Car>(doc) : null;
    },

    async findBySlug(slug: string): Promise<Car | null> {
        const col = await getCollection<Doc<Car>>("cars");
        const doc = await col.findOne({ slug } as Filter<Doc<Car>>);
        return doc ? fromDoc<Car>(doc) : null;
    },

    async findFeatured(limit = 8): Promise<Car[]> {
        const col = await getCollection<Doc<Car>>("cars");
        const docs = await col.find({ featured: true } as Filter<Doc<Car>>).limit(limit).toArray();
        return docs.map(fromDoc<Car>);
    },

    async findByCategory(categoryId: string, limit?: number): Promise<Car[]> {
        const col = await getCollection<Doc<Car>>("cars");
        let query = col.find({ categoryId } as Filter<Doc<Car>>).sort({ createdAt: -1 });
        if (limit) query = query.limit(limit);
        const docs = await query.toArray();
        return docs.map(fromDoc<Car>);
    },

    async findAll(filter: Filter<Doc<Car>> = {}): Promise<Car[]> {
        const col = await getCollection<Doc<Car>>("cars");
        const docs = await col.find(filter).sort({ createdAt: -1 }).toArray();
        return docs.map(fromDoc<Car>);
    },

    async count(filter: Filter<Doc<Car>> = {}): Promise<number> {
        const col = await getCollection<Doc<Car>>("cars");
        return col.countDocuments(filter);
    },

    async create(input: CreateCarInput): Promise<Car> {
        const col = await getCollection<Doc<Car>>("cars");
        const now = new Date();
        const doc: Doc<Car> = {
            _id: new ObjectId(),
            ...input,
            createdAt: now,
            updatedAt: now,
        };
        await col.insertOne(doc as Parameters<typeof col.insertOne>[0]);
        return fromDoc<Car>(doc);
    },

    async update(id: string, data: UpdateCarInput): Promise<Car | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Car>>("cars");
        const result = await col.findOneAndUpdate(
            { _id: oid } as Filter<Doc<Car>>,
            { $set: { ...data, updatedAt: new Date() } } as UpdateFilter<Doc<Car>>,
            { returnDocument: "after" }
        );
        return result ? fromDoc<Car>(result) : null;
    },

    async delete(id: string): Promise<boolean> {
        const oid = parseObjectId(id);
        if (!oid) return false;
        const col = await getCollection<Doc<Car>>("cars");
        const result = await col.deleteOne({ _id: oid } as Filter<Doc<Car>>);
        return result.deletedCount > 0;
    },
};
