//let a = 1;
//let b = 2;
//let c = a + b;
//console.log(c);
//2dahi
///function add(x, y) {
// return x + y;
//}
//const result = add(5, 10);
//console.log(result);
//git init
//gitignore
//git add .
//git commit -m 'first commit'
//git push
// 3 dahi
const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
