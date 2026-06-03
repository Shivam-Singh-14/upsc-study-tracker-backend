const PYQ =
require(
"../models/pyq.model"
);


const createPYQ =
async(req,res)=>{

try{

const pyq =
await PYQ.create(
req.body
);

res.status(201)
.json(pyq);

}

catch(err){

res.status(500)
.json({
error:
err.message
});

}

};


const getPYQ =
async(req,res)=>{

const pyqs =
await PYQ.find()

.populate(
"subject",
"name"
)

.populate(
"topic",
"name"
);

res.json(
pyqs
);

};


const updatePYQ =
async(req,res)=>{

const updated =
await PYQ.findByIdAndUpdate(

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

createPYQ,

getPYQ,

updatePYQ

};