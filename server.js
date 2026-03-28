const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send(`
        <html>
            <body style="background-color: #f0f0f0; text-align: center; font-family: sans-serif;">
                <h1>Hello from OpenShift!</h1>
                <p>Deployment Strategy: <strong>Basic S2I</strong></p>
                <p>Pod Name: <strong>${process.env.HOSTNAME || 'Local'}</strong></p>
            </body>
        </html>
    `);
});

app.get('/sample-data', (req, res) => {
    res.json({
        status: 'success',
        data: {
            message: 'This is a sample JSON response',
            servedAt: new Date().toISOString()
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
