import Database from 'better-sqlite3';

const db = new Database('app.db');

try {
    console.log('Migrating database for School Origin and Photo...');

    const tableInfo = db.pragma('table_info(students)');

    // Add school_origin
    const hasSchoolOrigin = tableInfo.some((col) => col.name === 'school_origin');
    if (!hasSchoolOrigin) {
        console.log('Adding school_origin column...');
        db.prepare('ALTER TABLE students ADD COLUMN school_origin TEXT').run();
    } else {
        console.log('school_origin column already exists.');
    }

    // Add photo_profile
    const hasPhotoProfile = tableInfo.some((col) => col.name === 'photo_profile');
    if (!hasPhotoProfile) {
        console.log('Adding photo_profile column...');
        db.prepare('ALTER TABLE students ADD COLUMN photo_profile TEXT').run();
    } else {
        console.log('photo_profile column already exists.');
    }

    console.log('Migration completed successfully.');
} catch (error) {
    console.error('Migration failed:', error);
} finally {
    db.close();
}
