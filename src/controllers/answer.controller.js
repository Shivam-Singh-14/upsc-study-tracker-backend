const Answer =
require(
"../models/answer.model"
);


const createAnswer =
async(req,res)=>{

try{

const answer =
await Answer.create(
req.body
);

res.status(201)
.json(answer);

}

catch(err){

res.status(500)
.json({
error:
err.message
});

}

};


const getAnswers =
async(req,res)=>{

const answers =
await Answer.find();

res.json(
answers
);

};


const updateAnswer =
async(req,res)=>{

const updated =
await Answer.findByIdAndUpdate(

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

createAnswer,

getAnswers,

updateAnswer

};