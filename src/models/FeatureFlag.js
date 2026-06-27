const { DataTypes } = require('sequelize');
const sequelize = require("../config/database");
const Organisations = require('./Organisation');


const FeatureFlag = sequelize.define('FeatureFlag', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    flagKey: {
        type: DataTypes.STRING,
        allowNull: false
    },
    isEnabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ['flagKey', 'organizationId']
        }
    ]
});

FeatureFlag.belongsTo(Organisations, { foreignKey: 'organizationId', onDelete: 'CASCADE' });
module.exports = FeatureFlag;