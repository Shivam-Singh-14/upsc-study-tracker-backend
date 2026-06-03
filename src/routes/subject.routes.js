const express =
require("express");

const router =
express.Router();

const {

createSubject,

getSubjects,
seedSubjects

} =
require(
"../controllers/subject.controller"
);

router.post(
"/",
createSubject
);

router.post(
"/seed",
seedSubjects
);

router.get(
"/",
getSubjects
);

module.exports =
router;