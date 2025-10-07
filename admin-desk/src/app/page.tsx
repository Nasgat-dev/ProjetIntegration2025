import { LoginForm } from "./login/components/loginform";

export default async function Home() {
  return (
    <div className="container mx-auto py-10">
      <LoginForm />
    </div>
  );
}
