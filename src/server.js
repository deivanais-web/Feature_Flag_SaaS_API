
const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");


const app = express();

app.use(cors());
app.use(express.json());
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Feature Flag API",
            version: "1.0.0"
        }
    },
    apis: [
        `${__dirname}/routes/*.js`
    ]
};


const swaggerDocs = swaggerJsdoc(swaggerOptions);

console.log("Swagger files:");
console.log(`${__dirname}/routes/*.js`);

console.log("SWAGGER PATHS:");
console.log(JSON.stringify(swaggerDocs.paths, null, 2));


app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocs)
);
// Routes
app.use("/api/super-admin", require("./routes/superAdminRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/flags", require("./routes/flagRoutes"));



app.get("/", (req, res) => {
    res.json({
        message: "API Running"
    })
});



const PORT = process.env.PORT || 5000;


sequelize.authenticate()
    .then(() => {
        console.log("SQL Connected");

        return sequelize.sync({
            force: false
        });
    })
    .then(() => {

        console.log("Database synced");

        app.listen(PORT, () => {
            console.log(` Server running on ${PORT}`);
        });

    })
    .catch((error) => {
        console.log(error);
    });