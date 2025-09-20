const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sql = require('mssql');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
const port = process.env.PORT || 3001;

// Конфигурация базы данных
const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  server: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
  },
};

// Подключение к MSSQL
sql.connect(dbConfig)
  .then(pool => {
    if (pool.connected) {
      console.log('✅ MSSQL подключена');
    }
  });

app.get('/api/services', async (req, res) => {
  const pool = await sql.connect(dbConfig);
  const result = await pool.request().query('SELECT ID_service AS id, ImageURL, ServiceName, Description, ServicePrice, Duration FROM Services');
  res.json(result.recordset);
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request()
      .input('email', sql.VarChar, email)
      .input('password', sql.VarChar, password)
      .query(`
        SELECT u.FirstName, u.MiddleName, u.LastName, r.UserRole
        FROM Users u
        JOIN Roles r ON u.Role_ID = r.ID_role
        WHERE u.Email = @email AND u.Password = @password
      `);

    if (result.recordset.length === 0) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }

    const user = result.recordset[0];
    const fullName = `${user.FirstName} ${user.MiddleName ? user.MiddleName + " " : ""}${user.LastName}`;
    
    res.json({ fullName, role: user.UserRole, email });
  } catch (err) {
    console.error('Ошибка при логине:', err);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

app.listen(port, () => {
  console.log(`🚀 Сервер запущен на порту ${port}`);
  console.log(`http://localhost:${port}/api/services`);
});