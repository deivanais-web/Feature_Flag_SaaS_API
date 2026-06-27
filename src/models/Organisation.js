
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Organisations= sequelize.define('Organisations',{
    id:{
       type:DataTypes.INTEGER,
        primaryKey:true,autoIncrement:true
    },
    name:{

        type:DataTypes.STRING,
        allowNull:false,
        unique:true,
        validate:{
            notEmpty:true
        }

    }
},{
        timestamps:true,
        indexes: [
        {
            unique: true,
            fields: ['name']
        }
    ]
    })


    module.exports=Organisations;
