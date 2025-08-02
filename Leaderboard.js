import React, { useEffect, useState } from 'react';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const snapshot = await firebase.firestore().collection('users').orderBy('points', 'desc').limit(10).get();
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(data);
    };

    fetchData();
  }, []);

  return (
    <div className="leaderboard">
      <h2>Top Users</h2>
      <ul>
        {users.map((user, index) => (
          <li key={user.id}>
            #{index + 1} - {user.name || 'User'}: {user.points || 0} points
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;
