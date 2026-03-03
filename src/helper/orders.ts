import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "@/lib/db";
import type { Order, CreateOrderInput } from "@/lib/models";

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

export const orders = {
    async findById(id: string): Promise<Order | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Order>>("orders");
        const doc = await col.findOne({ _id: oid } as Filter<Doc<Order>>);
        return doc ? fromDoc<Order>(doc) : null;
    },

    async findByUser(userId: string): Promise<Order[]> {
        const col = await getCollection<Doc<Order>>("orders");
        const docs = await col.find({ userId } as Filter<Doc<Order>>).sort({ createdAt: -1 }).toArray();
        return docs.map(fromDoc<Order>);
    },

    async findAll(): Promise<Order[]> {
        const col = await getCollection<Doc<Order>>("orders");
        const docs = await col.find({}).sort({ createdAt: -1 }).toArray();
        return docs.map(fromDoc<Order>);
    },

    async create(input: CreateOrderInput): Promise<Order> {
        const col = await getCollection<Doc<Order>>("orders");
        const now = new Date();
        const doc: Doc<Order> = {
            _id: new ObjectId(),
            ...input,
            items: input.items.map((item) => ({
                ...item,
                id: item.id || new ObjectId().toString(),
            })),
            createdAt: now,
            updatedAt: now,
        };
        await col.insertOne(doc as Parameters<typeof col.insertOne>[0]);
        return fromDoc<Order>(doc);
    },

    async updateStatus(id: string, status: Order["status"]): Promise<Order | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Order>>("orders");
        const result = await col.findOneAndUpdate(
            { _id: oid } as Filter<Doc<Order>>,
            { $set: { status, updatedAt: new Date() } } as UpdateFilter<Doc<Order>>,
            { returnDocument: "after" }
        );
        return result ? fromDoc<Order>(result) : null;
    },
};
