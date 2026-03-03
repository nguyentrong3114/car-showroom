import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "@/lib/db";
import type { Brand, CreateBrandInput, UpdateBrandInput } from "@/lib/models";

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

export const brands = {
    async findById(id: string): Promise<Brand | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Brand>>("brands");
        const doc = await col.findOne({ _id: oid } as Filter<Doc<Brand>>);
        return doc ? fromDoc<Brand>(doc) : null;
    },

    async findBySlug(slug: string): Promise<Brand | null> {
        const col = await getCollection<Doc<Brand>>("brands");
        const doc = await col.findOne({ slug } as Filter<Doc<Brand>>);
        return doc ? fromDoc<Brand>(doc) : null;
    },

    async findAll(): Promise<Brand[]> {
        const col = await getCollection<Doc<Brand>>("brands");
        const docs = await col.find({}).sort({ name: 1 }).toArray();
        return docs.map(fromDoc<Brand>);
    },

    async create(input: CreateBrandInput): Promise<Brand> {
        const col = await getCollection<Doc<Brand>>("brands");
        const now = new Date();
        const doc: Doc<Brand> = {
            _id: new ObjectId(),
            name: input.name,
            slug: input.slug,
            logo: input.logo ?? null,
            country: input.country ?? null,
            description: input.description ?? null,
            createdAt: now,
            updatedAt: now,
        };
        await col.insertOne(doc as Parameters<typeof col.insertOne>[0]);
        return fromDoc<Brand>(doc);
    },

    async update(id: string, data: UpdateBrandInput): Promise<Brand | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Brand>>("brands");
        const result = await col.findOneAndUpdate(
            { _id: oid } as Filter<Doc<Brand>>,
            { $set: { ...data, updatedAt: new Date() } } as UpdateFilter<Doc<Brand>>,
            { returnDocument: "after" }
        );
        return result ? fromDoc<Brand>(result) : null;
    },

    async delete(id: string): Promise<boolean> {
        const oid = parseObjectId(id);
        if (!oid) return false;
        const col = await getCollection<Doc<Brand>>("brands");
        const result = await col.deleteOne({ _id: oid } as Filter<Doc<Brand>>);
        return result.deletedCount > 0;
    },
};
