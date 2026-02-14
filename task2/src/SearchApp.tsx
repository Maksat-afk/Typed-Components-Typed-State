import { useState } from 'react';
import type { User, Skill } from "../../task1/src/types";
import UserCard from "../../task1/src/UserCard";

const INITIAL_DATA: User[] = [
  { name: "Alice", email: "alice@mail.com", age: 25 },
  { name: "Bob", email: "bob@mail.com", age: 30 },
  { name: "Charlie", email: "charlie@mail.com", age: 28 },
  { name: "David", email: "david@mail.com", age: 35 },
  { name: "Emma", email: "emma@mail.com", age: 22 },
];

const SearchApp = () => {

  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const term = event.target.value;
    setSearchTerm(term);

    const filtered = users.filter((u) =>
      u.name.toLowerCase().includes(term.toLowerCase())
    );

    setFilteredUsers(filtered);
  };

  const handleClear = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setSearchTerm("");
    setFilteredUsers(users);
  };

  return (
    <div>
      <h1>User Search</h1>

      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search by name..."
      />

      <button onClick={handleClear}>
        Clear
      </button>

      {filteredUsers.length === 0 ? (
        <p>No results found</p>
      ) : (
        filteredUsers.map((user, index) => (
          <UserCard key={index} user={user}>
            <p>Search Result</p>
          </UserCard>
        ))
      )}
    </div>
  );
};

export default SearchApp;