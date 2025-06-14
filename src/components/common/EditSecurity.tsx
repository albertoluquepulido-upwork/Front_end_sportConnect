'use client';

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import React from 'react';
import { changePassword } from '@/lib/profile';

const FormSchema = z.object({
  old_password: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length >= 2, {
      message: 'Username must be at least 2 characters.',
    }),
  new_password: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length >= 2, {
      message: 'Name must be at least 2 characters.',
    }),
  repeat_password: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length >= 2, {
      message: 'Lastname must be at least 2 characters.',
    }),
});

export function EditSecurity() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      old_password: '',
      new_password: '',
      repeat_password: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    const formatedData = {
      old_password: data.old_password,
      new_password: data.new_password,
    };

    try {
      await changePassword(formatedData);
    } catch (error) {
      console.warn(error);
      toast.error(
        'There was an error changing your password. Please check your current password and try again.'
      );
      return;
    }

    toast.success('You have successfully changed your password');
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Change your password</SheetTitle>
          <SheetDescription>
            Change your password. Click save when you're done.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="h-full w-full space-y-6 p-4"
          >
            <FormField
              control={form.control}
              name="old_password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Current Password"
                      type="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="new_password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="New Password"
                      type="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="repeat_password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Repeat new Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Repeat new password"
                      type="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter className="p-0">
              <SheetClose asChild>
                <Button type="submit">Save changes</Button>
              </SheetClose>
              <SheetClose asChild>
                <Button variant="outline">Close</Button>
              </SheetClose>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
