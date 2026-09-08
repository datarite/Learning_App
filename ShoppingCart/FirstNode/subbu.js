// let a = 10;
// let b = 15;
// console.log(a+b);


// const fruits = ["Apple", "Orange", "Mango"];

// for (const fruit of fruits) {
//     console.log(fruit);
// }

const express = require('express');

const app = express()

app.use(express.json())

// app.use(express.urlencoded({ extended: true })); 


app.get('/users', (req,res) => {
    res.json([{id: 1, name: 'Ram'},{id: 2, name: 'Tom'}])
})

app.get('/users/:id', (req,res) => {
    res.json({
        id: req.params.id,
        name: 'Eugine'
    })
});

app.post('/users', (req,res) => {
    console.log(req.body)
    res.status(202).json(req.body)
});

app.post('/login', (req,res) => {
    //console.log(req.body)
    const username=req.body.username;
    const password = req.body.password;
    if(username === "Tomi" && password === "123123"){
        res.json({
            status:"success",
            message:"username matched"
        })
    }
    else{
        res.json({
            status:"failure",
            message:"not matched"
        })
    }
    console.log(username, password);
    //res.status(202).json(req.body)
});

app.post('/register', (req,res) => {
    const { username, email, password } = req.body;
    if( !username || !email || !password ){
       return res.status(400).json({
            status:"error",
            message:"All fields are required"
        })
    }
    if(password.length < 6 ) {
       return res.status(400).json({
            status:"error",
            message:"Password must be at least 6 characters long"
        })

    }
    return res.status(201).json({
        status:"success",
        message:"User registered successfully"
    })
    
console.log("New user registered:", { username, email });
})

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
