const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : true}));
const userRouter = require('./routes/user');

const {connectMongoDB} = require('./connections.js');
const {logRequestResponse} = require('./middlewares/middlewares');



const port = 4040;

connectMongoDB('mongodb://127.0.0.1:27017/RestfulUsers');








app.use('/users',logRequestResponse(),userRouter);













app.listen(port,()=>{
    console.log(`Our server is running at port :  ${port}`);
})
