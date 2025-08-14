// app/components/Navbar.jsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#f0f0f0" }}>
      <Link href="/">Home</Link> |{" "}
      <Link href="/about">About</Link> |{" "}
      <Link href="/projects">Projects</Link> |{" "}
      <Link href="/login">Login</Link> |{""}
      <Link href="/signup">Signup</Link>
    </nav>
  );
}
