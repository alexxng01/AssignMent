import mongoose from 'mongoose';
import Contact from './models/Contact.js';

async function addContactMessages() {
  try {
    await mongoose.connect('mongodb://localhost:27017/school_Assignment');

    const messages = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Question about course registration',
        message: 'I would like to know how to register for the Mathematics course.',
        senderRole: 'guest',
        status: 'pending',
        priority: 'medium'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        subject: 'Technical issue with assignment submission',
        message: 'I am having trouble uploading my assignment. The file upload keeps failing.',
        senderRole: 'student',
        status: 'read',
        priority: 'high'
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        subject: 'Feedback on course content',
        message: 'The Science course material is excellent! Thank you for the clear explanations.',
        senderRole: 'student',
        status: 'resolved',
        priority: 'low'
      }
    ];

    for (const msg of messages) {
      await Contact.findOneAndUpdate(
        { email: msg.email, subject: msg.subject },
        msg,
        { upsert: true, new: true }
      );
      console.log(`Contact message from ${msg.name} added`);
    }

    console.log('Contact messages added successfully');
  } catch (error) {
    console.error('Error adding contact messages:', error);
  } finally {
    mongoose.disconnect();
  }
}

addContactMessages();
