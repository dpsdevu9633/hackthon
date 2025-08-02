import React, { useEffect, useState } from 'react';
import firebase from '../firebase';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [wasteLogs, setWasteLogs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const usersSnapshot = await firebase.firestore().collection('users').get();
      setUsers(usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const logsSnapshot = await firebase.firestore().collection('wasteLogs').get();
      setWasteLogs(logsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>
      <h3>Registered Users</h3>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} - {user.phone}</li>
        ))}
      </ul>

      <h3>Waste Logs</h3>
      <ul>
        {wasteLogs.map(log => (
          <li key={log.id}>{log.type} - {log.weight}kg from {log.userId}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;
