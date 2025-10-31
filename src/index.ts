require('dotenv').config();
import express from 'express';
import { PORT } from './config';

const server = express();

server.get('/', (req, res) => {
  res.send('<h1>Hello</h1>');
});

server.listen(PORT);
