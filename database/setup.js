const { Sequelize, DataTypes } = require("sequelize");
require('dotenv').config();

const isProduction = process.env.NODE_ENV === 'production';

const db = new Sequelize({ 
    dialect: isProduction
        ? process.env.DB_TYPE
        : process.env.DB_TYPE_DEV, 
    storage: isProduction
        ? `database/${process.env.DB_NAME}`
        : `database/${process.env.DB_NAME_DEV}`, 
})

async function setupDatabase() { 
    try { 
        await db.authenticate(); 
        console.log('Connection to database established successfully.'); 

        await db.sync({ force: true })
        console.log('Database file created at:', `database/${process.env.DB_NAME}`); 

        await db.close(); 
    } catch (error) { 
         console.error('Unable to connect to the database:', error); 
    } 
}

const Music = db.define('Music', {
  trackId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  songTitle: {
    type: DataTypes.STRING,
    allowNull: false
  },
  artistName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  albumName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  genre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER,
  },
  releaseYear: {
    type: DataTypes.INTEGER,
  }
});


if (require.main === module) {
    setupDatabase();
}

module.exports = { db, Music };