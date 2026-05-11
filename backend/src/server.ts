import { createServer } from './app.js';
import { env } from './config/env.js';

const app = createServer();

app.listen(env.port, () => {
  console.log(`Marwee API listening on http://localhost:${env.port}`);
});
