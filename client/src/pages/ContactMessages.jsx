import { useState, useEffect } from 'react';
import { contactAPI } from '../utils/api';

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editMessage, setEditMessage] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await contactAPI.getMessages();
      const msgs = Array.isArray(res.data) ? res.data : [];
      setMessages(msgs);
      if (msgs.length > 0) setShowNotification(true);
    } catch {
      setMessages([]);
    }
  };

  // Add this function to allow Home to trigger a refresh
  window.refreshContactMessages = fetchMessages;

  const deleteMessage = async (id) => {
    try {
      await contactAPI.deleteMessage(id);
      setMessages(messages.filter(msg => msg._id !== id));
      if (selected && selected._id === id) setSelected(null);
    } catch {
      // Optionally show error
    }
  };

  const startEdit = (msg) => {
    setSelected(msg);
    setEditMessage(msg.message);
    setEditing(true);
  };

  const saveEdit = async () => {
    try {
      await contactAPI.updateMessage(selected._id, editMessage);
      setMessages(messages.map(m => m._id === selected._id ? { ...m, message: editMessage } : m));
      setEditing(false);
      setSelected(null);
    } catch {
      // Optionally show error
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
        {showNotification && (
          <button
            className="flex items-center px-3 py-1 bg-red-100 text-red-700 rounded-full font-medium shadow"
            onClick={() => setShowNotification(false)}
          >
            <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            New Message
          </button>
        )}
      </div>
      <div className="card">
        {messages.length === 0 ? (
          <p>No contact messages found.</p>
        ) : (
          <ul className="space-y-2">
            {messages.map((msg, idx) => (
              <li key={msg._id || idx} className="bg-white p-4 rounded-lg shadow flex flex-col cursor-pointer">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900" onClick={() => setSelected(msg)}>{msg.name} ({msg.email})</span>
                  <div className="flex gap-2">
                    <button
                      className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 border-2 border-yellow-700 font-bold"
                      style={{ minWidth: 70 }}
                      onClick={(e) => { e.stopPropagation(); startEdit(msg); }}
                    >Edit</button>
                    <button
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 border-2 border-red-700 font-bold"
                      style={{ minWidth: 70 }}
                      onClick={(e) => { e.stopPropagation(); deleteMessage(msg._id || idx); }}
                    >Delete</button>
                  </div>
                </div>
                <span className="text-gray-600" onClick={() => setSelected(msg)}>{msg.message}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {editing && (
        <div className="bg-yellow-50 p-4 rounded-lg mt-4">
          <h2 className="text-lg font-semibold text-yellow-700 mb-2">Edit Message</h2>
          <textarea
            className="w-full border rounded px-3 py-2 mb-2"
            value={editMessage}
            onChange={e => setEditMessage(e.target.value)}
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded font-semibold mr-2" onClick={saveEdit}>Save</button>
          <button className="bg-gray-300 px-4 py-2 rounded font-semibold" onClick={() => setEditing(false)}>Cancel</button>
        </div>
      )}
      {selected && !editing && (
        <div className="bg-blue-50 p-4 rounded-lg mt-4">
          <h2 className="text-lg font-semibold text-blue-700 mb-2">Message Details</h2>
          <p><span className="font-medium">From:</span> {selected.name} ({selected.email})</p>
          <p><span className="font-medium">Message:</span> {selected.message}</p>
          <button className="mt-2 px-3 py-1 bg-gray-300 rounded" onClick={() => setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default ContactMessages;
