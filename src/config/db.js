// 資料庫連線設定 (目前為模擬，實際使用時請接入 PostgreSQL)
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  database: process.env.DB_NAME || 'threadlite_db',
};

console.log('📦 資料庫設定已載入 (模擬模式)');
// 實際連線請使用 pg 或 sequelize
// const pool = new Pool(dbConfig);

module.exports = dbConfig;
