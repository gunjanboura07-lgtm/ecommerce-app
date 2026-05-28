function Login() {
  const login = () => {
    localStorage.setItem("user", "true");
    alert("Logged in");
  };

  return (
    <div>
      <h2>Login</h2>
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;