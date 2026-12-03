import { Link } from "react-router-dom";
export default function PageNotFound() {
  return (
    <div>
      <h2>page not found</h2>
      <Link to="/">back to home</Link>
    </div>
  );
}
