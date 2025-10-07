"use client";

import { useEffect, useState } from "react";
import { getUserById } from "@/app/service/userService";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  SortingState,
  getSortedRowModel,
  ColumnFiltersState,
  getFilteredRowModel,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { User } from "../types/user";
import { UserForm } from "./user-form";
import { getColumns } from "./columns";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { deleteUser, getAllUsers } from "../../service/userService";
import { DialogDescription } from "@radix-ui/react-dialog";
import React from "react";
import { Input } from "../../components/ui/input";
import { notifyFailure, notifySuccess } from "../../lib/utils";
import { getMessagesByUsername, Message } from "@/app/service/messageService";
export function DataTable() {
  const [data, setData] = useState<User[]>([]);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedUserForMessage, setSelectedUserForMessage] =
    useState<User | null>(null);
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [userMessages, setUserMessages] = useState<Message[]>([]);

  // Fetch users
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const users = await getAllUsers();
    setData(users);
  };

  const handleEdit = (user: User) => {
    try {
      setUserToEdit(user);
      setIsDialogOpen(true);
    } catch (error) {
      console.error("error update user:" + user.id_user);
      console.error(error);
    }
  };

  const handleDelete = async (id_user: number) => {
    try {
      await deleteUser(id_user);
      notifySuccess("user successfully deleted");
      await loadUsers(); // Refresh after deletion
    } catch (error) {
      notifyFailure("issue during deletion");
      console.error(error);
    }
  };

  const handleMessageUser = async (user: User) => {
    try {
      setSelectedUserForMessage(user);
      setIsMessageDialogOpen(true);

      const fullUser = await getUserById(user.id_user);
      if (!fullUser) {
        console.error("User not found.");
        return;
      }

      const messages = await getMessagesByUsername(fullUser.username);
      console.log("Messages fetched from Chatbox:", messages);

      setUserMessages(messages);
    } catch (err) {
      console.error(" Error in microservice communication:", err);
    }
  };

  const columns = getColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
    onMessageUser: handleMessageUser,
  });

  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
  });

  return (
    <div className="overflow-hidden rounded-md border">
      <div className="p-4">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setUserToEdit(null)}>Add New User</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>
              {userToEdit ? "Edit User" : "Add New User"}
            </DialogTitle>
            <DialogDescription />
            <UserForm
              userToEdit={userToEdit || undefined}
              onSuccess={async () => {
                setIsDialogOpen(false);
                setUserToEdit(null);
                await loadUsers();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
        <DialogContent>
          <DialogTitle>User Messages</DialogTitle>
          <DialogDescription>
            Messages for: <strong>{selectedUserForMessage?.username}</strong>
          </DialogDescription>

          <div className="space-y-2 mt-4 max-h-60 overflow-y-auto">
            {selectedUserForMessage ? (
              userMessages.map((msg, index) => (
                <div
                  key={index}
                  className="bg-muted text-muted-foreground border rounded-md p-2"
                >
                  <div>
                    <strong>{msg.sender}</strong>:
                  </div>
                  <div>{msg.content}</div>
                </div>
              ))
            ) : (
              <p>No messages.</p>
            )}
          </div>

          <div className="mt-4 flex justify-end">
            <Button onClick={() => setIsMessageDialogOpen(false)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex items-center py-4">
        <Input
          placeholder="Filter username..."
          value={
            (table.getColumn("username")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("username")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
