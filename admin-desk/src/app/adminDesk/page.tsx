"use client";

import { logout } from "../login/components/login";
import { DataTable } from "./components/data-table";

export default function Home() {
  return (
    <div className="container mx-auto py-10">
      <div>
        <h1>admin desk </h1>{" "}
      </div>
      <div>
        <button
          className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
          onClick={() => logout()}
        >
          logout
        </button>
      </div>
      <br />
      <DataTable />
    </div>
  );
}
