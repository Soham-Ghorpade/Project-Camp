import express from 'express';
import cors from 'cors';
import healthCheckRouter from './routes/healthCheck.js';

const app = express();

// basic configuration
app.use(express.json({limit: '16kb'}));
app.use(express.urlencoded({extended: true, limit: '16kb'}));
app.use(express.static('public'));

// cors(cross-origin resource sharing) configuration
app.use(cors({
    origin : process.env.CORS_ORIGIN?.split(',') || 'localhost:5173',
    credentials : true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
  
app.use('/api/v1/healthcheck', healthCheckRouter);


app.get('/',(req,res)=>{
    res.send("Welcome to the API");
})


export default app;