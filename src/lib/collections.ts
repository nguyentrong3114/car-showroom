/**
 * MongoDB collection helpers — CRUD operations.
 * Replaces all `prisma.model.*` calls.
 *
 * Usage:
 *   import { users, cars, categories } from "@/lib/collections";
 *   const user = await users.findByEmail("test@example.com");
 */
import { ObjectId, type Filter, type UpdateFilter } from "mongodb";
import { getCollection, parseObjectId } from "./db";
import type {
    User,
    Car,
    Category,
    Brand,
    Order,
    OrderItem,
    TestDrive,
    Contact,
    CreateUserInput,
    CreateCarInput,
    UpdateCarInput,
    CreateCategoryInput,
    UpdateCategoryInput,
    CreateBrandInput,
    UpdateBrandInput,
    CreateOrderInput,
    CreateTestDriveInput,
    CreateContactInput,
} from "./models";

// ─── Internal document types (with _id instead of id) ───────────────────────

type Doc<T> = Omit<T, "id"> & { _id: ObjectId };

function fromDoc<T>(doc: Doc<T>): T {
    const { _id, ...rest } = doc as Record<string, unknown>;
    return { ...rest, id: (_id as ObjectId).toString() } as T;
}

// ─── Users ────────────────────────────────────────────────────────────────────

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

// ─── Categories ───────────────────────────────────────────────────────────────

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

// ─── Brands ───────────────────────────────────────────────────────────────────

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

// ─── Cars ─────────────────────────────────────────────────────────────────────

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

// ─── Orders ───────────────────────────────────────────────────────────────────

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

// ─── Test Drives ──────────────────────────────────────────────────────────────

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

// ─── Contacts ─────────────────────────────────────────────────────────────────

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
