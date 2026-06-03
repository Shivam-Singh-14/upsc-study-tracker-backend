const Topic =
require(
"../models/topic.model"
);

const Revision =
require(
"../models/revision.model"
);


// CREATE

const createTopic =
async(req,res)=>{

try{

const topic =
await Topic.create(
req.body
);

res.status(201)
.json(topic);

}

catch(err){

res.status(500)
.json({
error:
err.message
});

}

};


// GET ALL

const getTopics =
async(req,res)=>{

try{

const topics =
await Topic.find()

.populate(
"subject",
"name"
);

res.json(
topics
);

}

catch(err){

res.status(500)
.json({
error:
err.message
});

}

};


// UPDATE

const updateTopic =
async(req,res)=>{

try{

const updated =
await Topic.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);

if(
req.body.completed
){

const now =
new Date();

const revisions=[

{
topic:
updated._id,

revisionDate:
new Date(
now.getTime()
+
7*24*60*60*1000
),

type:
"weekly"
},

{
topic:
updated._id,

revisionDate:
new Date(
now.getTime()
+
30*24*60*60*1000
),

type:
"monthly"
},

{
topic:
updated._id,

revisionDate:
new Date(
now.getTime()
+
90*24*60*60*1000
),

type:
"quarterly"
}

];

await Revision.insertMany(
revisions
);

}

res.json(
updated
);

}

catch(err){

res.status(500)
.json({
error:
err.message
});

}

};

module.exports={

createTopic,

getTopics,

updateTopic

};