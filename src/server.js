const express = require("express");
const cors = require("cors");

require("dotenv").config();

const connectDB =
require("./config/mongo");

connectDB();

// const subjectRoutes =
// require(
// "./routes/subject.routes"
// );

// const topicRoutes =
// require(
// "./routes/topic.routes"
// );

// const studySlotRoutes =
// require(
// "./routes/studySlot.routes"
// );

// const revisionRoutes =
// require(
// "./routes/revision.routes"
// );

// const answerRoutes =
// require(
// "./routes/answer.routes"
// );

// const pyqRoutes =
// require(
// "./routes/pyq.routes"
// );

// const dashboardRoutes =
// require("./routes/dashboard.routes");

const routes =
require(
"./routes"
);

const app = express();

app.use(
cors({
origin: "*",
methods: [
"GET",
"POST",
"PATCH",
"PUT",
"DELETE"
],
credentials:false
})
);
app.use(express.json());

// app.use(
//     "/api/dashboard",
//     dashboardRoutes
// );

// app.use(
// "/api/subjects",
// subjectRoutes
// );

// app.use(
// "/api/topics",
// topicRoutes
// );

// app.use(
// "/api/study-slots",
// studySlotRoutes
// );

// app.use(
// "/api/revisions",
// revisionRoutes
// );

// app.use(
// "/api/answers",
// answerRoutes
// );

// app.use(
// "/api/pyq",
// pyqRoutes
// );
app.use(
"/api",
routes
);
app.get("/", (req, res) => {
    res.send("UPSC Tracker Backend");
});

app.get(
"/health",
(req,res)=>{

res.json({

status:
"ok"

});

}
);

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(
        `Server running on ${PORT}`
    );
});