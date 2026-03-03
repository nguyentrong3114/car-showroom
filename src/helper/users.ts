import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "@/lib/db";
import type { User, CreateUserInput } from "@/lib/models";

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

export const users = {
    async findById(id: string): Promise<User | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<User>>("users");
        const doc = await col.findOne({ _id: oid } as Filter<Doc<User>>);
        return doc ? fromDoc<User>(doc) : null;
    },

    async findByEmail(email: string): Promise<User | null> {
        const col = await getCollection<Doc<User>>("users");
        const doc = await col.findOne({ email } as Filter<Doc<User>>);
        return doc ? fromDoc<User>(doc) : null;
    },

    async findAll(): Promise<User[]> {
        const col = await getCollection<Doc<User>>("users");
        const docs = await col.find({}).toArray();
        return docs.map(fromDoc<User>);
    },

    async create(input: CreateUserInput): Promise<User> {
        const col = await getCollection<Doc<User>>("users");
        const now = new Date();
        const doc: Doc<User> = {
            _id: new ObjectId(),
            email: input.email,
            name: input.name,
            phone: input.phone ?? null,
            password: input.password ?? null,
            role: input.role ?? "CUSTOMER",
            avatar: input.avatar ?? null,
            image: input.image ?? null,
            emailVerified: input.emailVerified ?? null,
            createdAt: now,
            updatedAt: now,
        };
        await col.insertOne(doc as Parameters<typeof col.insertOne>[0]);
        return fromDoc<User>(doc);
    },

    async update(id: string, data: Partial<Omit<User, "id" | "createdAt">>): Promise<User | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<User>>("users");
        const result = await col.findOneAndUpdate(
            { _id: oid } as Filter<Doc<User>>,
            { $set: { ...data, updatedAt: new Date() } } as UpdateFilter<Doc<User>>,
            { returnDocument: "after" }
        );
        return result ? fromDoc<User>(result) : null;
    },

    async delete(id: string): Promise<boolean> {
        const oid = parseObjectId(id);
        if (!oid) return false;
        const col = await getCollection<Doc<User>>("users");
        const result = await col.deleteOne({ _id: oid } as Filter<Doc<User>>);
        return result.deletedCount > 0;
    },
};
