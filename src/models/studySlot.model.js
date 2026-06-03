const mongoose =
require("mongoose");

const studySlotSchema =
new mongoose.Schema({

date: {

type:String,

required:true

},

startTime: {

type:String,

required:true

},

endTime: {

type:String,

required:true

},

subject: {

type:
mongoose.Schema.Types.ObjectId,

ref:
"Subject",

required:true

},

topic: {

type:
mongoose.Schema.Types.ObjectId,

ref:
"Topic"

},

completed: {

type:Boolean,

default:false

},

actualMinutes: {

type:Number,

default:0

}

});

module.exports =
mongoose.model(
"StudySlot",

studySlotSchema
);