const mongoose = require('mongoose');
const path = require('path');
const Admin = require('./models/Admin');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const createDevAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        const existingAdmin = await Admin.findOne({ username: 'dev' });
        if (existingAdmin) {
            console.log('Dev admin already exists');
            return;
        }
        
        const admin = new Admin({
            username: 'dev',
            password: 'dev123' // Change this in production
        });
        
        await admin.save();
        console.log('Dev admin created successfully');
    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
};

createDevAdmin();
