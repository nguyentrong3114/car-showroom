import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "@/lib/db";
import type { TestDrive, CreateTestDriveInput } from "@/lib/models";

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

export const testDrives = {
    async findById(id: string): Promise<TestDrive | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<TestDrive>>("test_drives");
        const doc = await col.findOne({ _id: oid } as Filter<Doc<TestDrive>>);
        return doc ? fromDoc<TestDrive>(doc) : null;
    },

    async findByUser(userId: string): Promise<TestDrive[]> {
        const col = await getCollection<Doc<TestDrive>>("test_drives");
        const docs = await col.find({ userId } as Filter<Doc<TestDrive>>).sort({ createdAt: -1 }).toArray();
        return docs.map(fromDoc<TestDrive>);
    },

    async findAll(): Promise<TestDrive[]> {
        const col = await getCollection<Doc<TestDrive>>("test_drives");
        const docs = await col.find({}).sort({ createdAt: -1 }).toArray();
        return docs.map(fromDoc<TestDrive>);
    },

    async create(input: CreateTestDriveInput): Promise<TestDrive> {
        const col = await getCollection<Doc<TestDrive>>("test_drives");
        const now = new Date();
        const doc: Doc<TestDrive> = {
            _id: new ObjectId(),
            ...input,
            createdAt: now,
            updatedAt: now,
        };
        await col.insertOne(doc as Parameters<typeof col.insertOne>[0]);
        return fromDoc<TestDrive>(doc);
    },

    async updateStatus(id: string, status: TestDrive["status"]): Promise<TestDrive | null> {
        const oid = parseObjectId(id);
        if (!oid) return null;
        const col = await getCollection<Doc<TestDrive>>("test_drives");
        const result = await col.findOneAndUpdate(
            { _id: oid } as Filter<Doc<TestDrive>>,
            { $set: { status, updatedAt: new Date() } } as UpdateFilter<Doc<TestDrive>>,
            { returnDocument: "after" }
        );
        return result ? fromDoc<TestDrive>(result) : null;
    },
};
