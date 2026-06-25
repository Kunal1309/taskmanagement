const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/taskmanager';

    const conn = await mongoose.connect(dbURI, {
      serverSelectionTimeoutMS: 8000, // Fail fast after 8 seconds
      connectTimeoutMS: 8000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`\n❌ MongoDB Connection Failed`);
    console.error(`   Error: ${error.message}\n`);

    if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.error('   ⚠️  Atlas DNS lookup failed. Please check:');
      console.error('   1. Your Atlas cluster is NOT paused → cloud.mongodb.com');
      console.error('   2. Your IP is whitelisted → Atlas → Network Access → Add IP');
      console.error('   3. Or temporarily allow all IPs: 0.0.0.0/0\n');
    } else if (error.message.includes('Authentication failed')) {
      console.error('   ⚠️  Wrong username or password in MONGODB_URI\n');
    } else if (error.message.includes('ECONNREFUSED')) {
      console.error('   ⚠️  Local MongoDB is not running. Start it with: mongod\n');
    }

    console.warn('   ⚡ Server is running in DEGRADED mode — database unavailable.\n');
  }
};

module.exports = connectDB;
