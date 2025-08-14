export default function SignupPage() {
  console.log("Rendering Signup page...");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Signup</h1>
      <form>
        <input type="text" placeholder="Name" /><br /><br />
        <input type="email" placeholder="Email" /><br /><br />
        <input type="password" placeholder="Password" /><br /><br />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
