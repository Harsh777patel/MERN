const mongoose = require('mongoose');
const url = "mongodb+srv://harsh:royalharsh4004@cluster0.i6jxwnb.mongodb.net/mydb?retryWrites=true&w=majority&appName=Cluster0"

//asynchronous function return-promise object
//  means sab sath me run krte hai
mongoose.connect(url)

    .then((result) => {
        console.log('database connected');

    })
    .catch((err) => {
        console.log(err);


    });
console.log('task 1');
console.log('task 2');

module.exports = mongoose;
