import express from 'express';
import { config } from 'dotenv';
import { json } from 'body-parser';
import router  from './routes/index';


config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());
app.use('/api', router);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});