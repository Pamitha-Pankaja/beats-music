// src/app/register/page.tsx
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="min-h-screen grid place-items-center bg-black">
      <RegisterForm />
    </main>
  );
}
