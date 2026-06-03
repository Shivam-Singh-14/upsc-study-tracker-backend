const express =
require("express");

const router =
express.Router();

router.use(
"/dashboard",
require(
"./dashboard.routes"
)
);

router.use(
"/subjects",
require(
"./subject.routes"
)
);

router.use(
"/topics",
require(
"./topic.routes"
)
);

router.use(
"/study-slots",
require(
"./studySlot.routes"
)
);

router.use(
"/revisions",
require(
"./revision.routes"
)
);

router.use(
"/answers",
require(
"./answer.routes"
)
);

router.use(
"/pyq",
require(
"./pyq.routes"
)
);

module.exports =
router;