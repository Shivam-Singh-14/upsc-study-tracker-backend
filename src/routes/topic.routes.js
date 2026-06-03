const express =
require(
"express"
);

const router =
express.Router();

const {

createTopic,

getTopics,

updateTopic

}
=
require(
"../controllers/topic.controller"
);


router.post(
"/",
createTopic
);

router.get(
"/",
getTopics
);

router.patch(
"/:id",
updateTopic
);

module.exports=
router;