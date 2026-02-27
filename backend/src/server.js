import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`FashionForge API listening on port ${env.port}`);
});
