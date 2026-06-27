const { DataTypes } = require('sequelize');
const sequelize = require("../config/database");
const Organisations = require('./Organisation');



const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('ORG_ADMIN', 'END_USER'),
        allowNull: false
    }
}, {
    timestamps: true
});

User.belongsTo(Organisations, { foreignKey: 'organizationId', onDelete: 'CASCADE' });
module.exports = User;
