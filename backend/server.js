const express = require("express");
const app = express();
const cors = require("cors");
const mysql = require("mysql2");
app.use(cors()); //Accept the port
app.use(express.json()); //convert into the json formate

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Sureshj@2625",
  database: "todo",
});

db.connect((err) => {
  if (err) {
    console.log("Error occurred", err);
    return;
  } else {
    console.log("connected with database");
  }
});

app.get("/", (req, res) => {
  // res.send("Default Route");
  db.query("select * from todoItems", (err, result) => {
    if (err) {
      console.log("Error Occured", err);
      return;
    }
    console.log("Data: ", result);
    res.send(result);
  });
});

app.post("/add-item", (req, res) => {
  console.log(req.body);

  db.query(
    `insert into todoItems(itemDescription)values('${req.body.text}')`,
    (err, result) => {
      if (err) {
        console.log("Error occured");
        return;
      }
      console.log("Created Successfully");
    },
  );
  res.send("added successfully");
});

app.put("/", (req, res) => {});

app.listen(3000, () => {
  console.log("Server started running");
});
