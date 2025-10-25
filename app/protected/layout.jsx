// app/protected/layout.jsx
export const metadata = {
  title: "Protected Page",
  description: "Accessible only to logged-in users"
};

export default function ProtectedLayout({ children }) {
  return (
    <div style={{ padding: "20px", backgroundColor: "#f4f4f4" }}>
      <h1>Protected Area</h1>
      {children}
    </div>
  );
}
