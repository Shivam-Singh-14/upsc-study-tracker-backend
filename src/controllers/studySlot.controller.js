const StudySlot =
require(
"../models/studySlot.model"
);


// CREATE

const createSlot =
async(req,res)=>{

try{

const slot =
await StudySlot.create(
req.body
);

res.status(201)
.json(slot);

}

catch(err){

res.status(500)
.json({
error:
err.message
});

}

};


// GET

const getSlots =
async(req,res)=>{

const slots =
await StudySlot.find()

.populate(
"subject",
"name"
)

.populate(
"topic",
"name"
);

res.json(
slots
);

};


// UPDATE

const updateSlot =
async(req,res)=>{

const updated =
await StudySlot.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);

res.json(
updated
);

};


module.exports={

createSlot,

getSlots,

updateSlot

};