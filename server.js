const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock User Database for Authentication
const VALID_EMAIL = "user@studycraft.com";
const VALID_PASS = "123456";

// Login Verification Route
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ success: false, message: "ई-मेल आणि पासवर्ड आवश्यक आहे!" });
    }
    
    // Check validation
    if (email === VALID_EMAIL && password === VALID_PASS) {
        return res.json({ success: true, message: "लॉगिन यशस्वी झाले!", user: email.split('@')[0] });
    } else {
        return res.status(401).json({ success: false, message: "चुकीचा ई-मेल किंवा पासवर्ड! (Demo Login: user@studycraft.com / 123456)" });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
