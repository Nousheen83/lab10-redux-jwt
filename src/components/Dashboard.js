import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome: {auth.user}</p>
      <p>JWT Token: {auth.token}</p>

      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
}
