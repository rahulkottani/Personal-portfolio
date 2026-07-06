// 1. Import the Express library we installed
const express = require('express');

// 2. Initialize our express application instance
const app = express();

// 3. Define the network port number for the server to listen on
const PORT = 5000;

// 4. Create our first server endpoint/route
app.get('/', (req, res) => {
    res.send('Backend Server is Running Successfully!');
});

// 5. Tell the server to start listening for browser traffic
app.listen(PORT, () => {
    console.log(`Server is running live at http://localhost:${PORT}`);
});