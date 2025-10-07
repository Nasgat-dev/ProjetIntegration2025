"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login } from "./login";

export function LoginForm() {
  const [state, loginAction] = useActionState(login, undefined);

  return (
    <form action={loginAction} className="flex max-w-[300px] flex-col gap-2">
      <div className="flex flex-col gap-2">
        <input
          id="username"
          name="username"
          placeholder="Username"
          type="text"
        />
        {state?.errors?.username && (
          <p className="text-red-500 text-sm">{state.errors.username[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Password"
        />
        {state?.errors?.password && (
          <p className="text-red-500 text-sm">{state.errors.password[0]}</p>
        )}
      </div>

      <LoginButton />
    </form>
  );
}

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
      disabled={pending}
    >
      {pending ? "Logging in..." : "Login"}
    </button>
  );
}
