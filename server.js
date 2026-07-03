const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// قواعد بيانات مؤقتة في الذاكرة تحفظ الحسابات والحجوزات الحقيقية
const USERS = [];
const BOOKINGS = [];

// 1. مسار تسجيل الحساب الجديد (لاعب / صاحب ملعب)
app.post('/api/register', async (req, res) => {
    const { username, phone, password, role } = req.body;
    
    if (USERS.find(u => u.username === username)) {
        return res.status(400).json({ message: 'اسم المستخدم مسجل مسبقاً، اختر اسماً آخر!' });
    }

    // تشفير كلمة المرور لحماية الحساب بجد
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now(), username, phone, password: hashedPassword, role };
    
    USERS.push(newUser);
    res.status(201).json({ message: 'تم تسجيل الحساب بنجاح' });
});

// 2. مسار تسجيل الدخول والتحقق من كلمة المرور
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const user = USERS.find(u => u.username === username);

    if (!user) return res.status(400).json({ message: 'اسم المستخدم غير موجود بالنظام!' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'كلمة المرور التي أدخلتها خاطئة!' });

    res.json({
        message: 'تم تسجيل الدخول بنجاح',
        user: { id: user.id, username: user.username, role: user.role }
    });
});

// 3. مسار إنشاء حجز جديد (خاص باللاعبين)
app.post('/api/bookings', (req, res) => {
    const { playerName, phone, fieldType, date, time, userId } = req.body;
    const newBooking = { id: Date.now(), playerName, phone, fieldType, date, time, userId };
    BOOKINGS.push(newBooking);
    res.status(201).json({ message: 'تم تسجيل الحجز بنجاح', booking: newBooking });
});

// 4. مسار جلب الحجوزات (خاص بصاحب الملعب للاطلاع عليها)
app.get('/api/bookings', (req, res) => {
    res.json(BOOKINGS);
});

// تشغيل خادم موقع كيك أوف
app.listen(3000, () => {
    console.log('سيرفر Kick Off يعمل بنجاح الآن على الرابط: http://localhost:3000');
});