import { Link } from "react-router-dom";
export default function HomePage() {
  return (
    <div>
      <h1>welcome to the home page</h1>
      <br />
      <Link to="/register">not a user ? register here!</Link>
    </div>
  );
}
