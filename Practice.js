const express = require("express");
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "A", mobileno: 8978735498, address: "ABC", age: 20 },
  { id: 2, name: "B", mobileno: 7873547890, address: "BCD", age: 25 }
];

// CREATE
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    mobileno: req.body.mobileno,
    address: req.body.address,
    age: req.body.age
  };

  students.push(newStudent);
  res.send(newStudent);
});

// READ all
app.get("/students", (req, res) => {
  res.send(students);
});

// READ by id
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).send("Student not found");
  res.send(student);
});

// UPDATE
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).send("Student not found");

  student.name = req.body.name;
  student.mobileno = req.body.mobileno;
  student.address = req.body.address;
  student.age = req.body.age;

  res.send(student);
});

// DELETE
app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.send("Student deleted");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});