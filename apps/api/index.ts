import http from 'http';
import 'dotenv/config';
import dbConnect from './Config/DBconnect';
import app from './src/app';

const PORT = process.env.PORT || 3000;

dbConnect();

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
