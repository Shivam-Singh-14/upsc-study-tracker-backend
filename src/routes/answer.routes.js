const express =
require(
"express"
);

const router =
express.Router();

const {

createAnswer,

getAnswers,

updateAnswer

}
=
require(
"../controllers/answer.controller"
);


router.post(
"/",
createAnswer
);

router.get(
"/",
getAnswers
);

router.patch(
"/:id",
updateAnswer
);

module.exports=
router;