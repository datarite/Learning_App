// const fs = require("fs");

// fs.readFile("sample.txt", "utf8", (err, data) => {

//     if (err) {
//         console.log(err);
//         return;
//     }

//     console.log(data);
// });


const express = require('express');

const app = express();

app.use(express.json());

app.post('/admin/dashboard', (req,res) => {

    const { username, role } = req.body;

        if(role === 'admin'){
            res.json({
                status: true,
                message: `Welcome to the dashboard, ${username}!`
            })
        
        }
        else{
            res.json({
                status: false,
                message: 'Access denied. Admins only.'
            })
        }

})
app.listen(3000, () => {
console.log('Server running on port 3000')
})
    