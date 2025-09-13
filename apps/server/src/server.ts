import express from "express";

const app = express();
const PORT = 3131;

app.get('/', (req, res) => {
  res.send('Healthy Check');
});

app.listen(PORT, () => {
  console.log(`App is listening at http://localhost:3131`);
});