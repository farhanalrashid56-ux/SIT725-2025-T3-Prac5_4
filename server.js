const express = require("express");
const app = express();

app.use(express.static("public"));

const bookRoutes = require("./routes/books.routes");
app.use(bookRoutes);

app.listen(3001, () => {
  console.log("Server running http://localhost:3000");
});
