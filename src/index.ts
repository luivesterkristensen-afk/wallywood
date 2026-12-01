import express from 'express';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`Server kører på http://localhost:${port}`);
});