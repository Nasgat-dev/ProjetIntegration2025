"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, ArrowUpDown } from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";

import { User } from "../types/user";

export function getColumns({
  onEdit,
  onDelete,
  onMessageUser,
}: {
  onEdit: (user: User) => void;
  onDelete: (id_user: number) => void;
  onMessageUser: (user: User) => void;
}): ColumnDef<User>[] {
  return [
    {
      accessorKey: "id_user",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            id_user
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    },
    { accessorKey: "username", header: "username" },
    { accessorKey: "password", header: "password" },
    { accessorKey: "service", header: "service" },
    { accessorKey: "is_admin", header: "is_admin" },
    { accessorKey: "created_at", header: "created_at" },
    {
      id: "actions",
      cell: ({ row }) => {
        const user = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => onEdit(user)}>
                Edit user
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(user.id_user)}>
                Delete user
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onMessageUser(user)}>
                message user
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
