
const loginAndRegister = async () => {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginRes = await fetch('http://localhost:4321/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'user', password: 'user123', role: 'user' })
        });

        if (!loginRes.ok) throw new Error('Login failed');

        const cookie = loginRes.headers.get('set-cookie');
        console.log('Logged in. Cookie:', cookie);

        // 2. Register Alice
        console.log('Registering Alice...');
        const aliceData = {
            fullName: 'Alice',
            nisn: '12345',
            dob: '2010-01-01',
            gender: 'Female',
            address: 'Street 1',
            city: 'City',
            province: 'Prov',
            parentEmail: 'alice@test.com',
            phone: '08123456789',
            category: 'reguler'
        };

        const regAliceRes = await fetch('http://localhost:4321/api/student/register-student', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': cookie || ''
            },
            body: JSON.stringify(aliceData)
        });

        const aliceResult = await regAliceRes.json();
        console.log('Alice Registration:', aliceResult);

        // 3. Register Bob (Duplicate NISN)
        console.log('Registering Bob with same NISN...');
        const bobData = { ...aliceData, fullName: 'Bob', nisn: '12345' };

        const regBobRes = await fetch('http://localhost:4321/api/student/register-student', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': cookie || ''
            },
            body: JSON.stringify(bobData)
        });

        const bobResult = await regBobRes.json();
        console.log('Bob Registration:', bobResult);

        if (bobResult.success === false && bobResult.message.includes('NISN sudah terdaftar atas nama siswa Alice')) {
            console.log('SUCCESS: Correct error message received!');
        } else {
            console.log('FAILED: Unexpected response for duplicate NISN.');
        }

    } catch (e) {
        console.error('Error:', e);
    }
};

loginAndRegister();
