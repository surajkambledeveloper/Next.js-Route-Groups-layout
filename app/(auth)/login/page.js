export default function LoginPage() {
  console.log("Rendering Login page...");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Login</h1>
      <form>
        <input type="email" placeholder="Email" /><br /><br />
        <input type="password" placeholder="Password" /><br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
