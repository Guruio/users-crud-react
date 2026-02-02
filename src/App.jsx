import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
const [name, setName] = useState("");
  useEffect(() => {
    fetch("http://localhost:3000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);
function addUser() {
  if (!name.trim()) return;

  fetch("http://localhost:3000/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: Date.now(),
      name: name,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      setUsers(data); // refresh list from backend response
      setName("");    // clear input
    });
}
function deleteUser(id) {
  fetch(`http://localhost:3000/api/users/${id}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then((data) => setUsers(data));
}

  return (
    <div>
      <h1>Users</h1>
<input
  type="text"
  placeholder="Enter name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<button onClick={addUser}>Add</button>

      <ul>
  {users.map((user) => (
    <li key={user.id}>
      {user.name}
      <button onClick={() => deleteUser(user.id)}>Delete</button>
    </li>
  ))}
</ul>

    </div>
  );
}

export default App;
