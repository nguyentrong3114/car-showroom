/**
 * TypeScript models — replaces Prisma-generated types.
 * All documents use a plain `id` string (stringified ObjectId).
 */

// ─── Enums ───────────────────────────────────────────────────────────────────

export type UserRole = "CUSTOMER" | "ADMIN" | "STAFF";

export type OrderStatus =
    | "PENDING"
    | "CONFIRMED"
    | "PROCESSING"
    | "COMPLETED"
    | "CANCELLED";

export type TestDriveStatus =
    | "PENDING"
    | "CONFIRMED"
    | "COMPLETED"
    | "CANCELLED";

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
    id: string;
    email: string;
    name: string;
    phone?: string | null;
    password?: string | null;
    role: UserRole;
    avatar?: string | null;
    emailVerified?: Date | null;
    image?: string | null;
    createdAt: Date;
    updatedAt: Date;
}

// ─── NextAuth: Account (OAuth providers) ─────────────────────────────────────

export interface Account {
    id: string;
    userId: string;
    type: string;
    provider: string;
    providerAccountId: string;
    refresh_token?: string | null;
    access_token?: string | null;
    expires_at?: number | null;
    token_type?: string | null;
    scope?: string | null;
    id_token?: string | null;
    session_state?: string | null;
}

// ─── NextAuth: Session ────────────────────────────────────────────────────────

export interface Session {
    id: string;
    sessionToken: string;
    userId: string;
    expires: Date;
}

// ─── NextAuth: Verification Token ────────────────────────────────────────────

export interface VerificationToken {
    id: string;
    identifier: string;
    token: string;
    expires: Date;
}

// ─── Category ─────────────────────────────────────────────────────────────────

export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string | null;
    image?: string | null;
    createdAt: Date;
    updatedAt: Date;
}

// ─── Brand ────────────────────────────────────────────────────────────────────

export interface Brand {
    id: string;
    name: string;
    slug: string;
    logo?: string | null;
    country?: string | null;
    description?: string | null;
    isActive?: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// ─── Car ──────────────────────────────────────────────────────────────────────

export interface Car {
    id: string;
    name: string;
    slug: string;
    brand: string;
    model: string;
    year: number;
    price: number;
    fuelType: string;
    transmission: string;
    horsepower?: number | null;
    seats?: number | null;
    color: string[];
    images: string[];
    introVideoUrl?: string | null;
    description?: string | null;
    inStock: boolean;
    featured: boolean;
    categoryId: string;
    createdAt: Date;
    updatedAt: Date;
}

// ─── Order ────────────────────────────────────────────────────────────────────

export interface OrderItem {
    id: string;
    orderId: string;
    carId: string;
    price: number;
    quantity: number;
}

export interface Order {
    id: string;
    orderNumber: string;
    userId: string;
    items: OrderItem[];
    totalAmount: number;
    status: OrderStatus;
    paymentMethod?: string | null;
    note?: string | null;
    createdAt: Date;
    updatedAt: Date;
}

// ─── TestDrive ────────────────────────────────────────────────────────────────

export interface TestDrive {
    id: string;
    userId: string;
    carName: string;
    fullName: string;
    phone: string;
    email?: string | null;
    preferredDate: Date;
    note?: string | null;
    status: TestDriveStatus;
    createdAt: Date;
    updatedAt: Date;
}

// ─── Contact ──────────────────────────────────────────────────────────────────

export interface Contact {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    subject?: string | null;
    message: string;
    isRead: boolean;
    createdAt: Date;
}

// ─── Input types (for create / update operations) ────────────────────────────

export type CreateUserInput = Pick<User, "name" | "email"> &
    Partial<Pick<User, "phone" | "password" | "role" | "avatar" | "image" | "emailVerified">>;

export type CreateCarInput = Omit<Car, "id" | "createdAt" | "updatedAt">;
export type UpdateCarInput = Partial<Omit<Car, "id" | "createdAt" | "updatedAt">>;

export type CreateCategoryInput = Omit<Category, "id" | "createdAt" | "updatedAt">;
export type UpdateCategoryInput = Partial<Omit<Category, "id" | "createdAt" | "updatedAt">>;

export type CreateBrandInput = Omit<Brand, "id" | "createdAt" | "updatedAt">;
export type UpdateBrandInput = Partial<Omit<Brand, "id" | "createdAt" | "updatedAt">>;

export type CreateOrderInput = Omit<Order, "id" | "createdAt" | "updatedAt">;

export type CreateTestDriveInput = Omit<TestDrive, "id" | "createdAt" | "updatedAt">;

export type CreateContactInput = Omit<Contact, "id" | "createdAt">;
