const mongoose = require('mongoose');
const mongooseURI="mongodb://localhost:27017/notebook"
// const connectToMongo=()=>{
    // mongoose.connect(mongooseURI,()=>{
    //     console.log("connected successfully")
    // })

 async function   connectToMongo(){ await mongoose.connect(mongooseURI).then(()=>{
                console.log("connected successfully")

                


    })
 }
 

module.exports= connectToMongo;