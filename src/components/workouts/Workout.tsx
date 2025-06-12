import useWorkoutStore from '@/stores/useWorkoutStore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Trash } from 'lucide-react';
import { deleteWorkout } from '@/lib/WorkoutRequests';
import { useState, useEffect } from 'react';

const formatDate = (created_at: string) => {
  const date = new Date(created_at);

  const months = [
    'ene',
    'feb',
    'mar',
    'abr',
    'may',
    'jun',
    'jul',
    'ago',
    'sep',
    'oct',
    'nov',
    'dic',
  ];

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  return `${day} ${month} ${year}, ${hours}:${minutes}`;
};

const Workout = ({
  id,
  nombre,
  descripcion,
  ejercicios,
  created_at,
  propietario,
  onDelete,
}: any) => {
  const router = useRouter();

  const setName = useWorkoutStore((state) => state.setName);
  const setDescription = useWorkoutStore((state) => state.setDescription);
  const setEjercicios = useWorkoutStore((state) => state.setEjercicios);

  const handleDelete = async () => {
    await deleteWorkout(id);
    onDelete(id);
  };

  return (
    <section className="bg-card border-b-border text-card-foreground flex flex-col gap-5 rounded-xl border-2 p-4 shadow">
      <div className="flex w-full flex-row items-center justify-between gap-4">
        <h3 className="text-sm font-bold xl:text-[17pt]">{nombre}</h3>
        <div className="flex flex-row items-center gap-2">
          <p className="text-muted-foreground tablet:inline-block hidden text-[6pt] xl:text-[9pt]">
            {formatDate(created_at)}
          </p>
          {propietario ? (
            <Trash
              color="red"
              onClick={handleDelete}
              className="hover:cursor-pointer"
            />
          ) : (
            <></>
          )}
        </div>
      </div>
      <p className="text-[9pt] xl:text-[12pt]">{descripcion}</p>
      <Button
        variant="default"
        className="py-2 text-xs hover:cursor-pointer xl:text-[12pt]"
        onClick={() => {
          setName(nombre);
          setDescription(descripcion);
          setEjercicios(ejercicios);

          router.push('/workouts/create-new-workout?mode=edit');
        }}
      >
        See Workout
      </Button>
    </section>
  );
};

export default Workout;
