// src/app/userDesk/page.tsx
import { getCurrentSession } from "@/app/login/components/session";
import UserDeskClient from "./components/userDeskClient";

export default async function UserDeskPage() {
  const session = await getCurrentSession();

  if (!session) {
    // redirect if session is missing
    return <div>Unauthorized</div>;
  }

  return (
    <UserDeskClient
      currentUser={{
        id_user: session.id_user,
        username: session.username,
        service: session.service,
      }}
    />
  );
}
