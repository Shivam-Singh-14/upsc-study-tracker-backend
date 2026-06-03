const Subject =
require(
"../models/subject.model"
);

const createSubject =
async (req,res)=>{

try{

const subject =
await Subject.create(
req.body
);

res.status(201)
.json(subject);

}

catch(err){

res.status(500)
.json({
error:
err.message
});

}

};

const getSubjects =
async(req,res)=>{

const subjects =
await Subject.find();

res.json(
subjects
);

};

const seedSubjects = async (req, res) => {

try {

const subjects = [

{ name: "GS1" },

{ name: "GS2" },

{ name: "GS3" },

{ name: "GS4" },

{ name: "Optional" },

{ name: "Current Affairs" },

{ name: "CSAT" }

];

await Subject.insertMany(
subjects,
{
ordered:false
}
);

res.json({
message:
"Subjects inserted"
});

}

catch(err){

res.json({
message:
"Already exists or inserted"
});

}

};

module.exports = {
createSubject,
getSubjects,
seedSubjects
};