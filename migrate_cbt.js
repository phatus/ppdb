import Database from 'better-sqlite3';

const db = new Database('app.db'); // Assuming the db file is named local.db or similar, need to check db/index.ts

try {
    console.log('Migrating database...');

    // Check if columns exist to avoid error
    const tableInfo = db.pragma('table_info(students)');
    const hasCbtAccount = tableInfo.some((col) => col.name === 'cbt_account');

    if (!hasCbtAccount) {
        console.log('Adding cbt_account column...');
        db.prepare('ALTER TABLE students ADD COLUMN cbt_account TEXT').run();
    } else {
        console.log('cbt_account column already exists.');
    }

    const hasCbtPassword = tableInfo.some((col) => col.name === 'cbt_password');
    if (!hasCbtPassword) {
        console.log('Adding cbt_password column...');
        db.prepare('ALTER TABLE students ADD COLUMN cbt_password TEXT').run();
    } else {
        console.log('cbt_password column already exists.');
    }

    console.log('Migration completed successfully.');
} catch (error) {
    console.error('Migration failed:', error);
} finally {
    db.close();
}
