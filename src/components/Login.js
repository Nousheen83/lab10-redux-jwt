import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";

export default function Login() {
  const dispatch = useDispatch();

  const handleLogin = () => {
    const fakeToken = "abc123.jwt.token";

    dispatch(
      login({
        user: "Nousheen Perween",
        token: fakeToken,
      })
    );
  };

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
