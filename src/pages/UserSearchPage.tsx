import React, { useState, useEffect } from 'react';
import './userPage.css';
import { searchUsers } from '../services/axiosFunctions';

// Define the type for a user object
interface User {
  _id: string;
  first_name: string;
  last_name: string;
  gender: string;
  phone_number: string;
}

const UserSearchPage: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Effect for debouncing the user's input
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500); // Wait 500ms after user stops typing

    return () => {
      clearTimeout(timerId);
    };
  }, [query]);

  // Effect for fetching data when the debounced query changes
  useEffect(() => {
    if (!debouncedQuery) {
      setUsers([]);
      return;
    }

    const fetchUsers = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // The backend server is expected to be running on port 5000
        const response = await searchUsers(debouncedQuery);
        setUsers(response?.users);
      } catch (err) {
        setError('Failed to fetch users. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, [debouncedQuery]);

  return (
    <div className="search-container">
      <h1>User Search</h1>
      <p>Search for users by their country or hotel.</p>
      
      <div className="search-box">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., Nigeria or Hilton"
          className="search-input"
        />
      </div>

      <div className="results-container">
        {isLoading && <p className="loading-text">Loading...</p>}
        {error && <p className="error-text">{error}</p>}
        {!isLoading && !error && users.length > 0 && (
          <ul className="user-list">
            {users.map((user) => (
              <li key={user._id} className="user-item">
                <strong>{user.first_name}</strong>
                <span> - {user.last_name}</span>
                <br />
                <span>{user.gender}</span>
                <br />
                <span>{user.phone_number}</span>
              </li>
            ))}
          </ul>
        )}
        {!isLoading && !error && users.length === 0 && debouncedQuery && (
          <p className="no-results-text">No users found.</p>
        )}
      </div>
    </div>
  );
};

export default UserSearchPage;