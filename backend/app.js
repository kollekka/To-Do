import connect from './config/db.js';
import express from 'express';
import taskRoutes from './routes/taskRoutes.js';
import cors from 'cors';

connect();

const app = express();
app.use(cors());

app.use(express.json());
app.use('/api', taskRoutes);

/**
 * @route GET /
 * @description Serves a simple message indicating that the server is running.
 * @access Public
 */
app.get('/', (req, res) => { 
    res.send('A simple Node App is '
        + 'running on this server') 
    res.end() 
}) 


const PORT = process.env.PORT ||5000;


app.listen(PORT,console.log(
  `Server started on port ${PORT}`));