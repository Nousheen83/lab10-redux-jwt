import { useSelector } from "react-redux";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lab 10 - Redux + JWT Demo</h1>
      {isLoggedIn ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;
