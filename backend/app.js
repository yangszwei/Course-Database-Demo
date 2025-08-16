import cors from 'cors';
import db from './lib/database.js';
import express from 'express';
import logger from './lib/logger.js';
import pino from 'pino-http';

const app = express();

// 建立並掛載全域資料庫連線池，後續可透過 `app.locals.db` 使用
try {
	app.locals.db = await db.connect();
} catch (err) {
	logger.fatal(err, 'Failed to connect to the database');
	process.exit(1); // 若連線失敗，則終止應用程式
}

// 加入跨來源資源共享 (CORS) 中介軟體
app.use(cors());

// 加入 HTTP 請求日誌中介軟體 (pino-http)
app.use(pino({ logger }));

export default app;
