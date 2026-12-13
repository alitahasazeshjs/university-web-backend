import express from "express";
import { connectDB } from "./db/db.js";
import studentRouter from "./routers/students.routes.js";
import authRouter from "./routers/auth.routes.js";
import handleUnknownRoute from "./controllers/unknownRoutes.controller.js";
import morgan from "morgan";

const app = express(); // creates an express application and stores that in app variable
connectDB();

// app.use() // Registers middleware to process incoming HTTP requests.
app.use(express.json()); // parses incoming JSON request bodies, making the data accessible through req.body
app.use(morgan("dev")); // morgan is a logging middleware for express, it helps you see information about incoming HTTP requests in your terminal, "dev" specifies the logging format (displays request information in a short, color-coded format.)


// Custome request logger middleware
// app.use((req,res,next) => {
//   console.log(`Method: ${req.method}, URL:${req.url}`);
//   next();
// }) 


app.use("/api/students", studentRouter); // we register a router, Express directs requests beginning with /api/students to studentRouter.Think of /api/students as the main entrance to all your student-related routes.
app.use("/api/auth", authRouter);


// middlware for handling unkown routes
app.use(handleUnknownRoute);  

// This is a express error-handling middleware
// error → The error that occurred.
// req → Incoming request.
// res → Response object.
// next → Pass the error to another error handler.
// Express recognizes this as error-handling middleware because it has four parameters.
app.use((error, req, res, next) => {
  
  // this checks wether the res has been sent, don't try to send another one, pass the error to the next error handler
  if (res.headersSent) {
    return next(error);
  }

  // check if the error is a mongoose ValidationError
  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((item) => item.message);

    return res.status(400).json({
      message: "Validation Error!",
      errors,
    });
  }

  res.status(500).json({
    message: "Internal Server Error!",
    error: error.message,
  });
});


app.listen(5000, () => {
  console.log("Running on port 5000");
});