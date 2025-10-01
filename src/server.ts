import express, {Request, Response} from 'express';
import morgan from 'morgan';

const app = express();

app.use(morgan('tiny'));

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

export default app;
