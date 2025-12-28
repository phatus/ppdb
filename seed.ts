
import { saveUser } from './src/lib/db.ts';

const adminUser = {
    id: 'admin-1',
    username: 'admin',
    password: 'password123', // In a real app this should be hashed
    role: 'admin',
    name: 'Administrator',
    email: 'admin@school.id'
};

console.log('Seeding admin user...');
try {
    // @ts-ignore
    await saveUser(adminUser);
    console.log('Admin user seeded successfully.');
} catch (e) {
    console.error('Error seeding user:', e);
}
