/**
 * MongoDB Native Driver — Database Utilities
 * Replaces Prisma client. Use this in API routes & server components.
 * Do NOT use in Edge middleware.
 */
import { ObjectId, type Collection, type WithId, type Document } from "mongodb";
import clientPromise, { getDatabase } from "./mongodb";

export { clientPromise, getDatabase, ObjectId };

// ─── Collection helpers ───────────────────────────────────────────────────────

export async function getCollection<T extends Document = Document>(
    name: string
): Promise<Collection<T>> {
    const db = await getDatabase();
    return db.collection<T>(name);
}

// ─── ID helpers ───────────────────────────────────────────────────────────────

/** Convert MongoDB _id to plain string id */
export function toId<T extends WithId<Document>>(doc: T): Omit<T, "_id"> & { id: string } {
    const { _id, ...rest } = doc;
    return { ...rest, id: _id.toString() } as Omit<T, "_id"> & { id: string };
}

/** Convert array of documents */
export function toIds<T extends WithId<Document>>(docs: T[]): (Omit<T, "_id"> & { id: string })[] {
    return docs.map(toId);
}

/** Safe ObjectId parse — returns null if invalid */
export function parseObjectId(id: string): ObjectId | null {
    if (!ObjectId.isValid(id)) return null;
    return new ObjectId(id);
}
