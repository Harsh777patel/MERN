const express = require('express');
const UserRouter = require('./routers/UserRouter');
const ProductRouter = require('./routers/ProductRouter');
const cors = require('cors');

const app = express();
const port = 5000;

//middleware- jb client req send krta hai toh direct route tak nhi jata middleware decide krta hai ki response dena hai ya nhi / ya res me kya bejna hai
app.use(cors({
    origin:['http://localhost:3000']
}))
app.use(express.json());
app.use('/user', UserRouter);
app.use('/product', ProductRouter);


// endpoint or route

//Endpoint wo public URL hota hai jisse client request bhejta hai aur backend res deta hai.
//Route me wo path (URL) hota hai jaha req aati hai  aur ushke liye backend decide krta hai ki kya res dena hai
app.get('/', (req, res) => {
    res.send('response from express ');
});

app.get('/add', (req, res) => {
    res.send('response from app');
});

//getall
app.get('/getall', (req, res) => {
    res.send('response from getall');
});


app.listen(port, () => {
    console.log('express server started');

});


