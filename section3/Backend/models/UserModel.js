const { Schema, model } = require('../connection');
//Schema- data ka structure define krta hai (blueprint)
//model- mongoDB ke sath collection ke sath CRUD operation krne ka tarika deta hai
const mySchema = new Schema({
    name: String,
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    city:{type:String, default: 'unknown'},
    createdAt: { type: Date, default: Date.now }
});

module.exports = model('user', mySchema);
