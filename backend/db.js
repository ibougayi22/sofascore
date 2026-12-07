const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Rzr832#@",
  database: "sofascore"
});

module.exports=connection