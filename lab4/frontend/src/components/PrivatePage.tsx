import useAuth from "../hooks/useAuth";

export default function PrivatePage() {
  const { currentUser, handleLogout } = useAuth();

  return (
    <div>
      <h1>THIS PAGE IS PRIVATE</h1>
      <p>{`Welcome ${currentUser?.username}`}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
