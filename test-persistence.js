
import fs from 'fs';

const loginAndRegister = async () => {
    try {
        console.log('--- Starting Persistence Test ---');

        // 1. Register New User
        const timestamp = Date.now();
        const username = `user_${timestamp}`;
        console.log(`1. Registering user: ${username}`);

        const regRes = await fetch('http://localhost:4321/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fullName: 'Test User',
                username: username,
                email: `${username}@test.com`,
                password: 'Password123',
                confirmPassword: 'Password123'
            })
        });

        const regData = await regRes.json();
        if (!regRes.ok) throw new Error(`Registration failed: ${regData.message}`);
        console.log('User registered successfully.');

        // 2. Check users.json
        console.log('2. Verifying users.json...');
        const usersFile = fs.readFileSync('src/data/users.json', 'utf-8');
        if (usersFile.includes(username)) {
            console.log('SUCCESS: User found in users.json');
        } else {
            console.error('FAILED: User NOT found in users.json');
        }

        // 3. Login
        const cookie = regRes.headers.get('set-cookie');

        // 4. Register Student
        const nisn = timestamp.toString().slice(-10);
        console.log(`4. Registering student with NISN: ${nisn}`);

        const studentData = {
            fullName: 'Test Student',
            nisn: nisn,
            dob: '2010-01-01',
            gender: 'Laki-laki',
            address: 'Test Address',
            city: 'Test City',
            province: 'Test Province',
            parentEmail: 'parent@test.com',
            phone: '08123456789',
            category: 'reguler'
        };

        const stdRes = await fetch('http://localhost:4321/api/student/register-student', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': cookie || ''
            },
            body: JSON.stringify(studentData)
        });

        const stdData = await stdRes.json();
        if (!stdRes.ok) throw new Error(`Student registration failed: ${stdData.message}`);
        console.log('Student registered successfully.');

        // 5. Check students.json
        console.log('5. Verifying students.json...');
        const studentsFile = fs.readFileSync('src/data/students.json', 'utf-8');
        if (studentsFile.includes(nisn)) {
            console.log('SUCCESS: Student found in students.json');
        } else {
            console.error('FAILED: Student NOT found in students.json');
        }

    } catch (e) {
        console.error('Error:', e);
    }
};

loginAndRegister();
