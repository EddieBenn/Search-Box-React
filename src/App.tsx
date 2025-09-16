import './App.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import UserSearchPage from './pages/UserSearchPage';

const routes = createBrowserRouter([
  {
    path: "/",
    element: <UserSearchPage />
  }
])


function App() {
  return (
    <div className="App">
      <RouterProvider router={routes} />
    </div>
  );
}

export default App;
