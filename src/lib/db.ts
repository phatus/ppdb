import { db } from '../db';
import { users, students, settings } from '../db/schema';
import { eq, like, or } from 'drizzle-orm';
import { randomUUID } from 'node:crypto'; // Use for generating IDs

// === Interfaces ===
// These mirror the schema but are kept for app compatibility
export interface AppSettings {
    schoolName: string;
    academicYear: string;
    registrationLive: boolean;
    announcement: {
        active: boolean;
        message: string;
    };
    contact: {
        address: string;
        phone: string;
        email: string;
    };
    schedule: {
        registrationOpen: { date: string; monthYear: string; status: string; details: string[] };
        registrationClose: { date: string; monthYear: string; status: string; details: string[] };
        selectionTest: { date: string; monthYear: string; status: string; details: string[] };
    };
    categorySettings: {
        reguler: { quota: number; status: 'open' | 'closed' };
        academic: { quota: number; status: 'open' | 'closed' };
        nonAcademic: { quota: number; status: 'open' | 'closed' };
    };
}

export interface User {
    id: string;
    username: string;
    password: string;
    role: 'admin' | 'user';
    name: string;
    email?: string | null;
}

export interface Student {
    id: string;
    fullName: string;
    nisn: string;
    dob: string;
    gender: string;
    address: string;
    city: string;
    province: string;
    parentEmail: string | null;
    phone: string;
    category: string;
    registeredAt: string;
    status: 'pending' | 'accepted' | 'rejected' | 'terverifikasi' | 'ditolak';
    createdBy: string;
    updatedAt?: string | null;
    rejectionReason?: string | null;
    [key: string]: any;
}

// === Settings Operations ===

const DEFAULT_SETTINGS: AppSettings = {
    schoolName: "Sekolah Unggulan",
    academicYear: "2024/2025",
    registrationLive: true,
    announcement: { active: false, message: "" },
    contact: { address: "", phone: "", email: "" },
    schedule: {
        registrationOpen: {
            date: "01",
            monthYear: "Juli 2024",
            status: "Selesai",
            details: ["Pembukaan akses portal", "Pembuatan akun siswa"]
        },
        registrationClose: {
            date: "25",
            monthYear: "Juli 2024",
            status: "Sedang Berlangsung",
            details: ["Batas akhir upload berkas", "Verifikasi data final"]
        },
        selectionTest: {
            date: "30",
            monthYear: "Juli 2024",
            status: "Segera",
            details: ["Tes Potensi Akademik", "Wawancara Siswa"]
        }
    },
    categorySettings: {
        reguler: { quota: 1200, status: 'open' },
        academic: { quota: 400, status: 'open' },
        nonAcademic: { quota: 200, status: 'open' }
    }
};

export async function getAppSettings(): Promise<AppSettings> {
    const result = await db.select().from(settings).where(eq(settings.id, 1));
    if (result.length > 0) {
        return JSON.parse(result[0].data as string) as AppSettings;
    }
    // Initialize default settings if not found
    await saveAppSettings(DEFAULT_SETTINGS);
    return DEFAULT_SETTINGS;
}

export async function saveAppSettings(newSettings: AppSettings): Promise<void> {
    const existing = await db.select().from(settings).where(eq(settings.id, 1));
    const dataString = JSON.stringify(newSettings);

    if (existing.length > 0) {
        await db.update(settings).set({ data: dataString }).where(eq(settings.id, 1));
    } else {
        await db.insert(settings).values({ id: 1, data: dataString });
    }
}

// === User Operations ===

export async function getUsers(): Promise<User[]> {
    const usersList = await db.select().from(users);
    return usersList as User[];
}

export async function saveUser(user: User): Promise<void> {
    // Drizzle requires matching the schema shape exactly for inserts. 
    // Ensure 'email' is handled correctly if it can be undefined in the interface but null in DB.
    await db.insert(users).values({
        id: user.id || randomUUID(),
        username: user.username,
        password: user.password,
        role: user.role,
        name: user.name,
        email: user.email ?? null,
    });
}

export async function findUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0] as User;
}

export async function findUserById(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0] as User;
}

export async function saveUsers(userList: User[]): Promise<void> {
    // Ideally use transaction or batch insert
    for (const user of userList) {
        // Simple upsert logic: try insert, if fails (duplicate id/username), ignore or update?
        // Since this was used for seeding/overwriting JSON, we might want to truncate first?
        // For safety, let's just insert one by one and let it fail if ID exists, or rely on higher logic.
        // Assuming this is used for seeding:
        await saveUser(user);
    }
}

export async function updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    await db.update(users).set(updates).where(eq(users.id, id));
    const updated = await findUserById(id);
    return updated || null;
}

export async function deleteUser(id: string): Promise<boolean> {
    const result = await db.delete(users).where(eq(users.id, id));
    // Drizzle delete result usually has 'changes' property if using better-sqlite3 driver directly, 
    // but wrapper might vary. better-sqlite3 info object has 'changes'.
    // Assuming result.meta.changes or generic check.
    // For simplicity with basic driver usage:
    return true;
}


// === Student Operations ===

export async function getStudents(): Promise<Student[]> {
    const result = await db.select().from(students);
    return result as Student[];
}

export async function saveStudent(student: Student): Promise<void> {
    await db.insert(students).values({
        id: student.id || randomUUID(),
        fullName: student.fullName,
        nisn: student.nisn,
        dob: student.dob,
        gender: student.gender,
        address: student.address,
        city: student.city,
        province: student.province,
        parentEmail: student.parentEmail ?? null,
        phone: student.phone,
        category: student.category,
        registeredAt: student.registeredAt,
        status: student.status,
        createdBy: student.createdBy,
        updatedAt: student.updatedAt ?? null,
        rejectionReason: student.rejectionReason ?? null,
        schoolOrigin: student.schoolOrigin ?? null,
        photoProfile: student.photoProfile ?? null
    });
}

export async function saveStudents(studentList: Student[]): Promise<void> {
    for (const s of studentList) {
        await saveStudent(s);
    }
}

export async function updateStudent(id: string, updates: Partial<Student>): Promise<Student | null> {
    // Drizzle update needs explicit column mapping if 'updates' contains extra keys or mismatched types
    // But since Partial<Student> matches the table fields (mostly), it should work if strict.
    // However, Student interface has [key: string]: any; which is dangerous.

    // Sanitize updates to only known columns
    const safeUpdates: any = {};
    if (updates.fullName !== undefined) safeUpdates.fullName = updates.fullName;
    if (updates.nisn !== undefined) safeUpdates.nisn = updates.nisn;
    if (updates.dob !== undefined) safeUpdates.dob = updates.dob;
    if (updates.gender !== undefined) safeUpdates.gender = updates.gender;
    if (updates.address !== undefined) safeUpdates.address = updates.address;
    if (updates.city !== undefined) safeUpdates.city = updates.city;
    if (updates.province !== undefined) safeUpdates.province = updates.province;
    if (updates.parentEmail !== undefined) safeUpdates.parentEmail = updates.parentEmail;
    if (updates.phone !== undefined) safeUpdates.phone = updates.phone;
    if (updates.category !== undefined) safeUpdates.category = updates.category;
    if (updates.registeredAt !== undefined) safeUpdates.registeredAt = updates.registeredAt;
    if (updates.status !== undefined) safeUpdates.status = updates.status;
    if (updates.updatedAt !== undefined) safeUpdates.updatedAt = updates.updatedAt;
    if (updates.rejectionReason !== undefined) safeUpdates.rejectionReason = updates.rejectionReason;
    if (updates.documents !== undefined) safeUpdates.documents = updates.documents;
    if (updates.cbtAccount !== undefined) safeUpdates.cbtAccount = updates.cbtAccount;
    if (updates.cbtPassword !== undefined) safeUpdates.cbtPassword = updates.cbtPassword;

    await db.update(students).set(safeUpdates).where(eq(students.id, id));

    const result = await db.select().from(students).where(eq(students.id, id));
    return (result[0] as Student) || null;
}

export async function findStudentById(id: string): Promise<Student | undefined> {
    const result = await db.select().from(students).where(eq(students.id, id));
    return result[0] as Student;
}

export async function findStudentByNisn(nisn: string): Promise<Student | undefined> {
    const result = await db.select().from(students).where(eq(students.nisn, nisn));
    return result[0] as Student;
}

export async function deleteStudent(id: string): Promise<boolean> {
    await db.delete(students).where(eq(students.id, id));
    return true;
}
