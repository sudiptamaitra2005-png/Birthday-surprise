const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Secure Passcode and Data (Server-side)
const CORRECT_PASSCODE = "1234";

const birthdayData = {
    title: "Happy Birthday",
    subtitle: "Wishing you a very Happy Birthday!",
    message: "May your day be filled with endless laughter, unforgettable moments, and all the love in the world. Keep shining bright!",
    photos: [
        "photo1.jpeg",
        "photo2.jpeg"
    ]
};

// Passcode Verification API Endpoint
app.post('/api/verify-passcode', (req, res) => {
    const { passcode } = req.body;

    if (!passcode) {
        return res.status(400).json({ 
            success: false, 
            message: "Passcode is required." 
        });
    }

    if (passcode === CORRECT_PASSCODE) {
        return res.json({ 
            success: true, 
            message: "Passcode verified successfully!",
            data: birthdayData 
        });
    } else {
        return res.status(401).json({ 
            success: false, 
            message: "Incorrect passcode! Please try again." 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});