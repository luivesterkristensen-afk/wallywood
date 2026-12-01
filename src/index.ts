import express from 'express';
import userRouter from './routes/userRouter.js'
import authRouter from './routes/authRouter.js'
import genreRouter from './routes/genreRouter.js'
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/users', userRouter)
app.use('/genres', genreRouter)
app.use('/auth', authRouter)


const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  console.log(`Server kører på http://localhost:${port}`);
});