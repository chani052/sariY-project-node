import express from 'express';
import cors from 'cors';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';


const server = express();
server.use(express.json());
server.use(cors());

server.use(notFound);
server.use(errorHandler);


export default server;