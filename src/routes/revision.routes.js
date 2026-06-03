const express =
require(
"express"
);

const router =
express.Router();

const {

getDue,

completeRevision

}
=
require(
"../controllers/revision.controller"
);

router.get(
"/",
getDue
);

router.patch(
"/:id",
completeRevision
);

module.exports=
router;