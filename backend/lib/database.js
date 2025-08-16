import sql from 'mssql';

/** 資料庫連線設定 */
const config = {
	user: process.env.DB_USER || 'sa',
	password: process.env.DB_PASSWORD || '',
	server: process.env.DB_HOST || 'localhost',
	port: Number(process.env.DB_PORT) || 1433,
	database: process.env.DB_NAME || 'NtunhsAtm',
	trustServerCertificate: true,
};

/**
 * 建立並取得全域連線池。
 *
 * - `sql.connect(config)` 會自動建立或回傳全域連線池
 * - 若已建立連線，再次呼叫會直接回傳同一個 pool
 *
 * @returns {Promise<import('mssql').ConnectionPool>} 已連線的 ConnectionPool 實例
 * @throws {Error} 若連線失敗則拋出錯誤
 */
const connect = () => {
	return sql.connect(config);
};

export default { connect };
