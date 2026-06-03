const Topic =
require(
"../models/topic.model"
);

const StudySlot =
require(
"../models/studySlot.model"
);

const Revision =
require(
"../models/revision.model"
);

const Answer =
require(
"../models/answer.model"
);

const PYQ =
require(
"../models/pyq.model"
);


const getDashboard =
async(req,res)=>{

try{

const totalTopics =
await Topic.countDocuments();

const completedTopics =
await Topic.countDocuments({
completed:true
});

const revisionDue =
await Revision.countDocuments({
completed:false
});

const pendingAnswers =
await Answer.countDocuments({
completed:false
});

const completedPYQ =
await PYQ.countDocuments({
completed:true
});

const totalSlots =
await StudySlot.countDocuments();

const doneSlots =
await StudySlot.countDocuments({
completed:true
});

const completion =
totalTopics===0
?0
:
Math.round(
(completedTopics/
totalTopics)
*
100
);

res.json({

totalTopics,

completedTopics,

completion,

revisionDue,

pendingAnswers,

completedPYQ,

studySlots:

{
total:
totalSlots,

completed:
doneSlots
}

});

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
getDashboard
};