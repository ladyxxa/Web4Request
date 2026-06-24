const express = require('express');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;


app.get('/login', (req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send('ladyxxa');
});


app.get('/id/:N', (req, res) => {
    const userId = req.params.N;
    
    const options = {
        hostname: 'nd.kodaktor.ru',
        path: `/users/${userId}`,
        method: 'GET',
        headers: {
            // Content-Type отсутствует!
        }
    };
    
    const apiReq = https.request(options, (apiRes) => {
        let data = '';
        
        apiRes.on('data', (chunk) => {
            data += chunk;
        });
        
        apiRes.on('end', () => {
            try {
                const jsonData = JSON.parse(data);
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.send(jsonData.login);
            } catch (error) {
                res.status(500).send('Error parsing response');
            }
        });
    });
    
    apiReq.on('error', (error) => {
        res.status(500).send(`Error: ${error.message}`);
    });
    
    apiReq.end();
});

app.get('/', (req, res) => {
    res.send('Moodle App Server. Use /login or /id/{N}');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
