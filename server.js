const express = require('express')
const app = express();
// const cors = require('cors');

// app.use(cors());

app.get('/test',(req, res)=>{
    console.log("request reached the server");
    res.json({message: 'server response sent successfully'});
});

app.listen(3000, ()=> {
    console.log(`server is listening on port 3000`)
});