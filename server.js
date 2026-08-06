const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-Memory User Database
const users = {};

// Dynamic Login / Signup Route
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ success: false, message: "ई-मेल आणि पासवर्ड आवश्यक आहे!" });
    }

    if (password.length < 4) {
        return res.status(400).json({ success: false, message: "पासवर्ड किमान ४ अक्षरांचा असावा!" });
    }

    // Check if user exists
    if (users[email]) {
        if (users[email] === password) {
            return res.json({ success: true, message: "लॉगिन यशस्वी!", user: email.split('@')[0] });
        } else {
            return res.status(401).json({ success: false, message: "चुकीचा पासवर्ड!" });
        }
    } else {
        // Register new user automatically
        users[email] = password;
        return res.json({ success: true, message: "नवीन अकाऊंट तयार करून लॉगिन झाले!", user: email.split('@')[0] });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
