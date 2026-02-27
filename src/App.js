import React, { useState, useEffect } from "react";
import Login from "./components/login";
import Dashboard from "./components/Dashboard"; // your main app component

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {user ? (
        <Dashboard user={user} />
      ) : (
        <Login setUser={setUser} />
      )}
    </div>
  );
}

export default App;