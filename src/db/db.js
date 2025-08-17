const mongoose = require("mongoose")
// how the server is connected to db is write here .

function connectToDB(){
     mongoose.connect("paste connection string").then(()=>{
          console.log("connected to db")
     })
}


module.exports = connectToDB