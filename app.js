import express from "express";
const app = express();
export default app;
import employeeRouter from "#api/employees";

// using app.route("/")... instead of app.get("/", () => {...}) lets you chain http methods together, letting you group them, e.g. you can do app.route("route").get((...) => {...}).post((...) => {...}).put((...) => {...}) - imo way better for organizing

app.use("/employees", employeeRouter);

app.use((err, req, res, next) =>
  res.status(err.code || 500).send(err.message ?? "It borken")
);
