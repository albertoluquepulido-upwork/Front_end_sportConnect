import React, { useCallback, useState } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { PostType } from '@/types/Types';
import { createNewPost } from '@/lib/posts';
import { toast } from 'sonner';
import { Clipboard } from 'lucide-react';
import ShinyText from '@/components/animations/ShinyText';
import StarBorder from '@/components/animations/StarBorder';

const CrearPost = () => {
  const [title, setTitle] = useState('');
  const [contenido, setContenido] = useState('');
  const [imagen, setImagen] = useState<FileList | null>();
  const [open, setOpen] = useState(false);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!title || !contenido) {
        toast.error('Please complete all fields before submitting.');
        return;
      }

      const nuevoPost: PostType = {
        titulo: title,
        texto: contenido,
        //@ts-ignore
        imagen,
        created_at: new Date().toISOString(),
      };

      try {
        const response = await createNewPost(nuevoPost);

        if (response.status === 201) {
          setTitle('');
          setContenido('');
          setImagen(null);
          toast.success('Post created successfully', {
            description: new Date().toLocaleString(),
          });
          setOpen(false); // Close the dialog after successful posts creation
        } else {
          console.error('Error al crear el post');
          toast.error('Post not created');
        }
      } catch (error) {
        console.error('Error al crear el post:', error);
        toast.error('Post not created');
      }
    },
    [title, contenido, imagen]
  );

  return (
    <Dialog open={open}>
      <DialogTrigger asChild>
        <Button variant="default" onClick={() => setOpen(true)}>
          <Clipboard />{' '}
          <ShinyText
            text="New post"
            disabled={false}
            speed={1.5}
            className="custom-class"
          />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create a new post</DialogTitle>
            <DialogDescription>
              Create a new post to share with your friends and the community.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Something crazy"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="text">Text</Label>
              <Input
                id="text"
                name="text"
                placeholder="Write your post content here"
                value={contenido}
                onChange={(e) => setContenido(e.target.value)}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="picture">Picture (PNG or JPG, max 1MB)</Label>
              <Input
                id="picture"
                type="file"
                accept="image/png, image/jpeg, image/webp"
                onChange={(e) => setImagen(e.target.files)}
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button
                variant="outline"
                type="button"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Publish</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CrearPost;
