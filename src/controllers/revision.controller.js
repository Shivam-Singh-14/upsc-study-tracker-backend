const Revision =
require(
"../models/revision.model"
);




const getDue =
async(req,res)=>{

const revisions =
await Revision.find()

.populate(
"topic",
"name"
);

res.json(
revisions
);

};


const completeRevision =
async(req,res)=>{

const revision =
await Revision.findByIdAndUpdate(

req.params.id,

{
completed:true
},

{
new:true
}

);

res.json(
revision
);

};

module.exports={

getDue,

completeRevision

};