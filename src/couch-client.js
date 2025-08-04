import nano from 'nano';
import dotenv from 'dotenv';

dotenv.config();

const token = Buffer.from(`${process.env.COUCH_USERNAME}:${process.env.COUCH_PASSWORD}`).toString('base64');

const couchConfig = nano({
  url: process.env.COUCH_URL,
  requestDefaults: {
    headers: {
      Authorization: `Basic ${token}`,
    }
  }
});

const couch = couchConfig.db.use(process.env.COUCH_DATABASE);

export default couch;