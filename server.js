// server.js

const express = require('express');
const axios = require('axios'); // נשתמש ב-axios לביצוע קריאת API
const app = express();
const port = process.env.PORT || 10000; 

// משתנה סביבה עבור ה-API Key, שיגיע מ-Render
const RENDER_API_KEY = process.env.RENDER_API_KEY; 
const RENDER_SERVICES_URL = 'https://api.render.com/v1/services';

// הגדרת Endpoint לכתובת /apps
app.get('/apps', async (req, res) => {
  if (!RENDER_API_KEY) {
    // אם המשתנה לא הוגדר ב-Render, נחזיר שגיאה
    return res.status(500).json({ error: 'RENDER_API_KEY is not set. Please set it in Render Environment settings.' });
  }

  try {
    const response = await axios.get(RENDER_SERVICES_URL, {
      headers: {
        // אימות באמצעות ה-API Key
        'Authorization': `Bearer ${RENDER_API_KEY}`, 
        'Accept': 'application/json',
      },
    });

    res.json(response.data); // מחזיר את רשימת השירותים שקיבלנו מ-Render API
  } catch (error) {
    console.error('Error fetching services:', error.message);
    // החזרת שגיאה אם הקריאה ל-Render API נכשלה (למשל, 401 Unauthorized)
    res.status(error.response ? error.response.status : 500).json({ 
        error: error.message,
        details: error.response ? error.response.data : 'No additional details'
    });
  }
});

// נקודת קצה בסיסית לבדיקה
app.get('/', (req, res) => {
    res.send('Node Service is running. Use /apps to see Render apps.');
});

app.listen(port, () => {
  console.log(`Node Server listening at port ${port}`);
});