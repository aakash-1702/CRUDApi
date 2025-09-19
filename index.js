const express = require('express');
const app = express();
app.use(express.json());// for accepting body from raw in json format
app.use(express.urlencoded({ extended: true }));// in url encoded format

const mongoose = require('mongoose');// requirement being fulfilled
const PORT  = 8000;


const users = require('./MOCK_DATA.json'); // users is an array 

// connecting the mongodb to  the nodejs
mongoose.
        connect('mongodb://127.0.0.1:27017/YoutubeData').
        then(() => console.log('DB connected')).
        catch((err) => console.log('DB failed to connect',err));

const userSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required : true,
    },
    lastName : {
        type : String,
        required : false,        
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    jobTitle : {
        type : String,
    },
    gender : {
        type : String,
    },
},{timestamps : true,});  // this timestamps tell about the time at which the data was created and edited


const User = mongoose.model('User',userSchema); // this is nothing but a user object of mongoose whose name is user and we have passed the userSchema as the schema for that object of mongoose 'user'



// REST API endpoints -> if the device is say other than the browser , then the JSON would be sent

app.get('/api/users',function(req,res){
    return res.send(users);

});

app.get('/api/users/:id', (req,res) =>{
    const id2 = req.params.id;
    if(isNaN(id2)){
        return res.status(401).send('Enter the valid id');
    }
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if(!user){
        return res.status(404).send('User not Found');
    }

    return res.json(user);
});

app.post('/api/users',async (req,res)=>{
    try{
        const {firstName , lastName , email , jobTitle , gender} = req.body;
        console.log(req.body);
        if(!firstName || !lastName || !email || !jobTitle || !gender){
            return res.status(400).json({"msg" : "Send the complete data"});
        }

        const result = await User.create({
            firstName : firstName , 
            lastName : lastName ,
            email : email , 
            jobTitle : jobTitle , 
            ender :  gender, 
        });

        console.log(result);

        return res.status(201).json({result});
    }
    catch(err){
        console.log('Error making the user' , err);
        return res.status(500).json({"err": "no user"});
    }

});


app.put('/api/users/:id',(req,res)=>{
    let id = req.params.id;
    const {job_title} = req.body;
    id = parseInt(id);
    const userExists = users.find(u => u.id === id)
    if(!userExists){
        return res.status(404).send('The user enetered does not exists');
    }
    userExists.job_title = job_title;

 });

app.delete('/api/users/:id',(req,res) =>{
    let id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    if(!user){
        res.status(404).send('User does not exists');
    }
    
    let index = users.indexOf(user);
    users.splice(index,1);
    
    res.status(200).send('User deleted successfully');
})

app.listen(PORT , ()=>{
    console.log(`our server is running at port : ${PORT}`);
})