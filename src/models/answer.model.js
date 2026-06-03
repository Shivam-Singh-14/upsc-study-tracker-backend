const mongoose =
require("mongoose");

const answerSchema =
new mongoose.Schema({

question:{

type:String,

required:true

},

date:{

type:Date,

default:Date.now

},

timeTaken:{

type:Number,

default:0

},

score:{

type:Number,

default:0

},

completed:{

type:Boolean,

default:false

}

});

module.exports=
mongoose.model(
"Answer",
answerSchema
);