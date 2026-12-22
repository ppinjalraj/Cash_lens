// const express = require("express");
// const cors = require("cors");
// const expenseRoutes = require("./routes/expenseRoutes");
// const connectDB = require("./config/db");
// require("dotenv").config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/expenses", expenseRoutes);

// app.get("/", (req, res) => {
//   res.send("Expense Tracker API is running");
// });

// const PORT = process.env.PORT || 5000;
// connectDB().then(() => {
//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });
// });
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const expenseRoutes = require("./routes/expenseRoutes");
const aiRoutes = require("./routes/aiRoutes"); // <-- [NEW] Import AI routes
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/expenses", expenseRoutes);
app.use("/api/ai", aiRoutes); // <-- [NEW] Register AI routes

app.get("/", (req, res) => {
  res.send("Expense Tracker API is running");
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
