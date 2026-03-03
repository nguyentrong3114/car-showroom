import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "@/lib/db";
import type { Category, CreateCategoryInput, UpdateCategoryInput } from "@/lib/models";

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

export const categories = {
    async findById(id: string): Promise<Category | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Category>>("categories");
        const doc = await col.findOne({ _id: oid } as Filter<Doc<Category>>);
        return doc ? fromDoc<Category>(doc) : null;
    },

    async findBySlug(slug: string): Promise<Category | null> {
        const col = await getCollection<Doc<Category>>("categories");
        const doc = await col.findOne({ slug } as Filter<Doc<Category>>);
        return doc ? fromDoc<Category>(doc) : null;
    },

    async findAll(): Promise<Category[]> {
        const col = await getCollection<Doc<Category>>("categories");
        const docs = await col.find({}).sort({ name: 1 }).toArray();
        return docs.map(fromDoc<Category>);
    },

    async create(input: CreateCategoryInput): Promise<Category> {
        const col = await getCollection<Doc<Category>>("categories");
        const now = new Date();
        const doc: Doc<Category> = {
            _id: new ObjectId(),
            name: input.name,
            slug: input.slug,
            description: input.description ?? null,
            image: input.image ?? null,
            createdAt: now,
            updatedAt: now,
        };
        await col.insertOne(doc as Parameters<typeof col.insertOne>[0]);
        return fromDoc<Category>(doc);
    },

    async update(id: string, data: UpdateCategoryInput): Promise<Category | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Category>>("categories");
        const result = await col.findOneAndUpdate(
            { _id: oid } as Filter<Doc<Category>>,
            { $set: { ...data, updatedAt: new Date() } } as UpdateFilter<Doc<Category>>,
            { returnDocument: "after" }
        );
        return result ? fromDoc<Category>(result) : null;
    },

    async delete(id: string): Promise<boolean> {
        const oid = parseObjectId(id);
        if (!oid) return false;
        const col = await getCollection<Doc<Category>>("categories");
        const result = await col.deleteOne({ _id: oid } as Filter<Doc<Category>>);
        return result.deletedCount > 0;
    },
};
