import { app } from "./app.js";
import dotenv from "dotenv";
import connect_DB from "./db/index.js";
dotenv.config({
  path: "./.env",
});
const port = process.env.PORT || 7000;

connect_DB()
  .then(() => {
    app.listen(port, () => {
      console.log(`server runnibg on port : ${port}...`);
    });
  })
  .catch((err) => {
    console.log("MGB connection error", err);
  });
