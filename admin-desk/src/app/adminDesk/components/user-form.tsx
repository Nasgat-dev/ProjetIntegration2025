"use client";
import { updateUser, addUser } from "../../service/userService";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/app/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/app/components/ui/form";

import { RadioGroup, RadioGroupItem } from "@/app/components/ui/radio-group";

import { Input } from "@/app/components/ui/input";
import { useEffect } from "react";
import { User } from "../types/user";
import { notifyFailure, notifySuccess } from "../../lib/utils";

//--------------------------------------------------//
//--------------------------------------------------//

const formSchema = z.object({
  username: z
    .string()
    .min(2, {
      message: "Username must be at least 2 characters.",
    })
    .trim(),
  password: z.string().min(4, {
    message: "Password must be at least 4 characters.",
  }),

  /*.regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
  .regex(/[0-9]/, { message: 'Contain at least one number.' })
  .regex(/[^a-zA-Z0-9]/, {
    message: 'Contain at least one special character.',
   })
  .trim()*/

  service: z.string().min(2, {
    message: "Service must be at least 2 characters.",
  }),

  is_admin: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

export function UserForm({
  userToEdit,
  onSuccess,
}: {
  userToEdit?: User;
  onSuccess?: () => void;
}) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      service: "",
      is_admin: false,
    },
  });

  // If edit, fill the form with user data
  useEffect(() => {
    if (userToEdit) {
      form.reset({
        username: userToEdit.username,
        password: userToEdit.password,
        service: userToEdit.service,
        is_admin: userToEdit.is_admin,
      });
    }
  }, [userToEdit, form]);

  async function onSubmitForm(values: FormValues) {
    try {
      if (userToEdit) {
        try {
          //----- update user -----//
          await updateUser({
            id_user: userToEdit.id_user,
            ...values,
          });
          notifySuccess("user updated successfully");
        } catch (error) {
          notifyFailure("failed to update user");
          console.error(error);
        }
      } else {
        try {
          //------- add user -------//
          await addUser(values);
          notifySuccess("user added successfully");
        } catch (error) {
          notifyFailure("failed to add new user");
          console.error(error);
        }
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      notifyFailure("issue on Submit Form");
      console.error(error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmitForm)} className="space-y-8">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Enter username" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter password"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Service</FormLabel>
              <FormControl>
                <Input placeholder="Enter service" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="is_admin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Admin Role</FormLabel>
              <FormControl>
                <RadioGroup
                  value={String(field.value)}
                  onValueChange={(value) =>
                    form.setValue("is_admin", value === "true")
                  }
                  className="flex flex-col gap-2"
                >
                  <FormItem className="flex items-center gap-2">
                    <FormControl>
                      <RadioGroupItem value="true" />
                    </FormControl>
                    <FormLabel className="font-normal">True</FormLabel>
                  </FormItem>

                  <FormItem className="flex items-center gap-2">
                    <FormControl>
                      <RadioGroupItem value="false" />
                    </FormControl>
                    <FormLabel className="font-normal">False</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          {userToEdit ? "Update User" : "Add User"}
        </Button>
      </form>
    </Form>
  );
}
