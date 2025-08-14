

export default function AuthLayout({ children }) {
  console.log("Rendering (auth) layout...");
  return <>{children}</>;  // Wrap children only, no <html> or <body>
}
