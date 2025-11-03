const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
app.use(cors());

app.use(express.json());

app.use('/api/login', async (req, res) => {
try {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }
   if(username != 'admin' && password != 'admin') {
        return res.status(401).json({ message: 'Invalid username or password' });
    }
    return res.status(200).json({ message: 'Login successful', token: '1234567890' });
} catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
}
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});