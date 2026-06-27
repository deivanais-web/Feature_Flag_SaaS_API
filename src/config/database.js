const {Sequelize}= require('sequelize');

require("dotenv").config();


const sequelize= new Sequelize(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASS,{
  host:process.env.DB_HOST,
  port:process.env.DB_PORT,
  user:process.env.DB_USER,
  pass:process.env.DB_PASS,

  dialect: "mssql",
  dialectOptions:{
    options:{
      trustedConnection:true,
                trustServerCertificate:true
    }
  },
  logging:false
});

module.exports=sequelize;
