import './config/env.js';
import server from './server.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT || 3000;

await connectDB();

server.listen(PORT, () => {
  console.log('connected to server');
});