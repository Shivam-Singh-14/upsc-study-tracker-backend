const mongoose =
require("mongoose");

const pyqSchema =
new mongoose.Schema({

subject:{

type:
mongoose.Schema.Types.ObjectId,

ref:
"Subject",

required:true

},

topic:{

type:
mongoose.Schema.Types.ObjectId,

ref:
"Topic"

},

year:{

type:Number,

required:true

},

completed:{

type:Boolean,

default:false

},

createdAt:{

type:Date,

default:Date.now

}

});

module.exports=
mongoose.model(
"PYQ",
pyqSchema
);