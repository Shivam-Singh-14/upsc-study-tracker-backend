const mongoose =
require("mongoose");

const revisionSchema =
new mongoose.Schema({

topic: {

type:
mongoose.Schema.Types.ObjectId,

ref:
"Topic",

required:true

},

revisionDate: {

type:Date,

required:true

},

completed: {

type:Boolean,

default:false

},

type:{

type:String,

enum:[
"weekly",
"monthly",
"quarterly"
]

}

});

module.exports=
mongoose.model(
"Revision",
revisionSchema
);