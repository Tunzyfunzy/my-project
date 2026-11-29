// Layout.jsx
import { Navbar1 } from "../components/Navbar1";

export default function Layout({ children }) {
  return (
    <div>
      <Navbar1 />
      <main>{children}</main>
    </div>
  );
}