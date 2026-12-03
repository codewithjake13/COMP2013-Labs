import FormComponent from "./FormComponent";
import useAuthForm from "../hooks/useAuthFrom";
export default function RegisterPage() {
  const auth = useAuthForm("register");
  return (
    <div>
      <FormComponent {...auth} currentPage="register" nextPage="login" />
    </div>
  );
}
