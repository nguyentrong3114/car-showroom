import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "@/lib/db";
import type { Contact, CreateContactInput } from "@/lib/models";

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

export const contacts = {
    async findById(id: string): Promise<Contact | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<Contact>>("contacts");
        const doc = await col.findOne({ _id: oid } as Filter<Doc<Contact>>);
        return doc ? fromDoc<Contact>(doc) : null;
    },

    async findAll(): Promise<Contact[]> {
        const col = await getCollection<Doc<Contact>>("contacts");
        const docs = await col.find({}).sort({ createdAt: -1 }).toArray();
        return docs.map(fromDoc<Contact>);
    },

    async findUnread(): Promise<Contact[]> {
        const col = await getCollection<Doc<Contact>>("contacts");
        const docs = await col.find({ isRead: false } as Filter<Doc<Contact>>).sort({ createdAt: -1 }).toArray();
        return docs.map(fromDoc<Contact>);
    },

    async create(input: CreateContactInput): Promise<Contact> {
        const col = await getCollection<Doc<Contact>>("contacts");
        const doc: Doc<Contact> = {
            _id: new ObjectId(),
            ...input,
            isRead: input.isRead ?? false,
            createdAt: new Date(),
        };
        await col.insertOne(doc as Parameters<typeof col.insertOne>[0]);
        return fromDoc<Contact>(doc);
    },

    async markRead(id: string): Promise<boolean> {
        const oid = parseObjectId(id);
        if (!oid) return false;
        const col = await getCollection<Doc<Contact>>("contacts");
        const result = await col.updateOne(
            { _id: oid } as Filter<Doc<Contact>>,
            { $set: { isRead: true } } as UpdateFilter<Doc<Contact>>
        );
        return result.modifiedCount > 0;
    },
};
