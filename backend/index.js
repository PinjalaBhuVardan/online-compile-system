const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const swaggerUi = require("swagger-ui-express");

const swaggerSpec = require("./swagger");


// ROUTES IMPORTS
const authRoutes = require("./routes/auth.routes");

const complaintRoutes = require("./routes/complaint.routes");

const userRoutes = require("./routes/user.routes");

const messageRoutes = require("./routes/message.routes");

const assignedRoutes = require("./routes/assigned.routes");


const app = express();


// MIDDLEWARES
app.use(cors());

app.use(express.json());


// SWAGGER ROUTE
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// API ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/complaint", complaintRoutes);

app.use("/api/users", userRoutes);

app.use("/api/message", messageRoutes);

app.use("/api/assigned", assignedRoutes);


// DEFAULT ROUTE
app.get("/", (req, res) => {
    res.send("Complaint Management Backend Running...");
});


// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});


// SERVER PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});