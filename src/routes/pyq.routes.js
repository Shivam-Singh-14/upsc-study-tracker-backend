const express =
require(
"express"
);

const router =
express.Router();

const {

createPYQ,

getPYQ,

updatePYQ

}
=
require(
"../controllers/pyq.controller"
);

router.post(
"/",
createPYQ
);

router.get(
"/",
getPYQ
);

router.patch(
"/:id",
updatePYQ
);

module.exports=
router;