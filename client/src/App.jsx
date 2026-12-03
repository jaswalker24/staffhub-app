import React, { useState } from 'react';

// temporary dashboard until the real one is ready
function App() {
  const [user, setUser] = useState(null);
  return (
    <div>
      <h1>StaffHub</h1>
      {!user ? (
        <button onClick={() => setUser({ name: 'Employee One' })}>login</button>
      ) : (
        <p>hello {user.name}</p>
      )}
    </div>
  );
}

export default App;
