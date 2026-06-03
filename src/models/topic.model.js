const mongoose =
require("mongoose");

const topicSchema =
new mongoose.Schema({

subject: {

type:
mongoose.Schema.Types.ObjectId,

ref:
"Subject",

required:
true

},

name: {

type:String,

required:true

},

progress: {

type:Number,

default:0

},

completed: {

type:Boolean,

default:false

},

revisionCount: {

type:Number,

default:0

},

createdAt: {

type:Date,

default:Date.now

}

});

module.exports =
mongoose.model(
"Topic",
topicSchema
);