const express =
require(
"express"
);

const router =
express.Router();

const {

createSlot,

getSlots,

updateSlot

}
=
require(
"../controllers/studySlot.controller"
);


router.post(
"/",
createSlot
);

router.get(
"/",
getSlots
);

router.patch(
"/:id",
updateSlot
);

module.exports=
router;