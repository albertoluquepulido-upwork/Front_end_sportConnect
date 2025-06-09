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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import React from 'react';
import { updateUser } from '@/lib/profile'; // Assuming this is the function to update user data

const FormSchema = z.object({
  nombre_usuario: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length >= 2, {
      message: 'Username must be at least 2 characters.',
    }),
  nombre: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length >= 2, {
      message: 'Name must be at least 2 characters.',
    }),
  apellidos: z
    .string()
    .optional()
    .refine((val) => val === undefined || val.length >= 2, {
      message: 'Lastname must be at least 2 characters.',
    }),
  email: z
    .string()
    .optional()
    .refine(
      (val) => val === undefined || z.string().email().safeParse(val).success,
      {
        message: 'Invalid email',
      }
    ),
  avatar: z
    .any()
    .optional()
    .refine(
      (fileList) => {
        if (!fileList || fileList.length === 0) return true;
        const file = fileList[0];
        const validTypes = ['image/png', 'image/jpeg', 'image/webp'];
        return validTypes.includes(file.type) && file.size <= 1024 * 1024;
      },
      {
        message: 'File must be PNG/JPEG and less than 1MB',
      }
    ),
});

export function EditProfile() {
  const [preview, setPreview] = React.useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      nombre_usuario: undefined,
      nombre: undefined,
      apellidos: undefined,
      email: undefined,
      avatar: undefined,
    },
  });

  const handleImageChange = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const validTypes = ['image/jpeg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        toast.error('Invalid image type. Only PNG or JPG allowed.');
        return reject('Invalid type');
      }

      if (file.size > 1024 * 1024) {
        toast.error('Image size must be less than 1MB.');
        return reject('Too large');
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        resolve(result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    const file = (data.avatar as FileList)?.[0];
    data.avatar = file;

    if (file) {
      try {
        data.avatar = file;
      } catch (err) {
        return;
      }
    }
    await updateUser(data);

    toast('You submitted the following values', {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you're done.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="h-full w-full space-y-6 p-4"
          >
            <FormField
              control={form.control}
              name="nombre_usuario"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="Username" {...field} />
                  </FormControl>
                  <FormDescription>
                    This is your public display name.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="apellidos"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lastname</FormLabel>
                  <FormControl>
                    <Input placeholder="Lastname" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="avatar"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Avatar</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept="image/png, image/jpeg, image/webp"
                      onChange={(e) => field.onChange(e.target.files)}
                    />
                  </FormControl>
                  <FormDescription>
                    Upload a PNG or JPG image (max 1MB)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {preview && (
              <div className="mt-4">
                <FormLabel className="mb-2 block">Preview</FormLabel>
                <img
                  src={preview}
                  alt="Avatar Preview"
                  className="max-h-48 rounded-lg shadow-md"
                />
              </div>
            )}

            <SheetFooter className="p-0">
              <Button type="submit">Save changes</Button>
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
