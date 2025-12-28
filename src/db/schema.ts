import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
    id: text('id').primaryKey(),
    username: text('username').notNull().unique(),
    password: text('password').notNull(),
    role: text('role').notNull(), // 'admin' | 'user'
    name: text('name').notNull(),
    email: text('email'),
});

export const students = sqliteTable('students', {
    id: text('id').primaryKey(),
    fullName: text('full_name').notNull(),
    nisn: text('nisn').notNull().unique(),
    dob: text('dob').notNull(),
    gender: text('gender').notNull(),
    address: text('address').notNull(),
    city: text('city').notNull(),
    province: text('province').notNull(),
    parentEmail: text('parent_email'),
    phone: text('phone').notNull(),
    category: text('category').notNull(), // 'reguler' | 'prestasi' | 'afirmasi'
    registeredAt: text('registered_at').notNull(),
    status: text('status').notNull().default('pending'), // 'pending' | 'accepted' | 'rejected' | 'terverifikasi' | 'ditolak'
    createdBy: text('created_by').notNull(),
    updatedAt: text('updated_at'),
    rejectionReason: text('rejection_reason'),
    documents: text('documents', { mode: 'json' }),
    cbtAccount: text('cbt_account'),
    cbtPassword: text('cbt_password'),
    schoolOrigin: text('school_origin'),
    photoProfile: text('photo_profile'),
});

export const settings = sqliteTable('settings', {
    id: integer('id').primaryKey(), // Singleton row with id=1
    data: text('data', { mode: 'json' }).notNull(), // Store complex settings as JSON
});
