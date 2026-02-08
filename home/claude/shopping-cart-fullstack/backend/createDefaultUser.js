const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  token: { type: String, default: null }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Create default user
async function createDefaultUser() {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ username: 'sarayu' });
    
    if (existingUser) {
      console.log('ℹ️  User "sarayu" already exists in database');
      process.exit(0);
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash('test123', 10);

    // Create new user
    const newUser = new User({
      username: 'sarayu',
      password: hashedPassword,
      token: null
    });

    await newUser.save();
    
    console.log('✅ Default user created successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('   Username: sarayu');
    console.log('   Password: test123');
    console.log('\n🎉 You can now login with these credentials!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating user:', error);
    process.exit(1);
  }
}

createDefaultUser();
