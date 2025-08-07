import app from "#app";
import express, { json } from "express";
import employees, { createEmployee } from "#db/employees";

const router = express.Router();

router
  .route("/")
  .get((req, res) => {
    res.send(employees);
  })
  .post((req, res) => {
    console.log("REQ BODY", req.body);
    if (!req.body?.name) {
      const errorMsg = !req.body ? "Body not given" : "Name in body not given";
      res.status(400).send(errorMsg);
    } else {
      const newEmployee = createEmployee(req.body.name);
      res.status(201).send(newEmployee);
    }
  });

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.route("/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.route("/:id").get((req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

export default router;
