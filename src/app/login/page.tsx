"use client";

import Button from "@/components/ui/button";
import { useForm } from "react-hook-form";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  const {
    register,
    handleSubmit,
  } = useForm<LoginForm>();

  const onSubmit = (data: LoginForm) => {
    console.log(data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[400px] p-8 border rounded-2xl"
      >
        <h1 className="text-2xl font-bold mb-6">
          Login
        </h1>

        <input
          {...register("email")}
          placeholder="Email"
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-xl mb-4"
        />

        <Button className="w-full">
          Login
        </Button>
      </form>
    </div>
  );
}