'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import useWorkoutStore from '@/stores/useWorkoutStore';
import WorkoutExercise from '@/components/workouts/WorkoutExercise';
import { createNewWorkout } from '@/lib/WorkoutRequests';
import { withAuth } from '@/components/auth/withAuth';
import { toast } from 'sonner';
import { ArrowLeft, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Temporizador } from '@/components/workouts/Temporizador';

function create_new_workout() {
  // Zustand Store for the workout
  const name = useWorkoutStore((state) => state.name);
  const description = useWorkoutStore((state) => state.description);
  const ejercicios = useWorkoutStore((state) => state.ejercicios);
  const duracion = useWorkoutStore((state) => state.duracion);
  const setName = useWorkoutStore((state) => state.setName);
  const setDescription = useWorkoutStore((state) => state.setDescription);
  const clearEjercicios = useWorkoutStore((state) => state.clearEjercicios);
  const setDuracion = useWorkoutStore((state) => state.setDuracion);

  const router = useRouter();
  const [seconds, setSeconds] = useState(duracion);
  const [timerActive, setTimerActive] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (timerActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timerActive]);

  const limpiarStore = () => {
    setName('');
    setDescription('');
    clearEjercicios();
    setSeconds(0);
  };

  useEffect(() => {
    setDuracion(seconds);
  }, [seconds]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${secs}`;
  };

  return (
    <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
      <div className="tablet:mx-10 laptop:mx-20 flex flex-col items-center gap-15 xl:gap-10">
        <section className="tablet:flex-row tablet:items-center flex w-full flex-col items-start justify-between gap-5">
          <div className="flex flex-row items-center gap-4">
            <ArrowLeft
              onClick={() => {
                router.push('/workouts');
                limpiarStore();
              }}
            />
            <h1 className="font-inter text-[15pt] font-bold xl:text-[21pt]">
              Workouts
            </h1>
          </div>
          <div className="flex flex-row items-center gap-2">
            <span className="text-muted-foreground font-mono text-sm">
              {formatTime(seconds)}
            </span>
            <Temporizador />
          </div>
          <Button
            variant="default"
            className="hover:cursor-pointer xl:w-1/8 xl:text-[12pt]"
            onClick={async () => {
              const data = {
                nombre: name,
                descripcion: description,
                ejercicios: ejercicios,
                duracion: seconds,
              };

              if (
                !data.nombre ||
                !data.descripcion ||
                data.ejercicios.length === 0
              ) {
                toast.error(
                  'Please fill in all fields and add at least one exercise.'
                );
                return;
              }

              const response = await createNewWorkout(data);

              if (response.status === 201) {
                setTimerActive(false); // Detener temporizador
                limpiarStore();

                toast('Workout created successfully', {
                  description: new Date().toLocaleString(),
                  action: {
                    label: 'Close',
                    onClick: () => console.log('Closed'),
                  },
                });
                router.push('/workouts');
              }
            }}
          >
            Create Workout
          </Button>
        </section>

        <section className="flex w-full flex-col items-start justify-start gap-5 xl:gap-5">
          <label htmlFor="name" className="label-crear-entrenamiento">
            Workout name
          </label>
          <Input
            type="text"
            id="name"
            placeholder="Workout name"
            value={name !== '' ? name : ''}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="description" className="label-crear-entrenamiento">
            Workout description
          </label>
          <Input
            type="text"
            id="description"
            placeholder="Workout description"
            value={description !== '' ? description : ''}
            onChange={(e) => setDescription(e.target.value)}
          />
        </section>

        {ejercicios.length === 0 ? (
          <section className="fondo-entrenamientos">
            <Dumbbell className="xl:h-10 xl:w-10" />
            <h3 className="font-semibold xl:text-[17pt]">Start now</h3>
            <p className="text-xs text-gray-400 xl:text-[12pt]">
              You haven't added an exercise
            </p>
          </section>
        ) : (
          ejercicios.map((ejercicio, index) => (
            <WorkoutExercise
              name={ejercicio.name}
              //@ts-ignore
              image={ejercicio.image}
              //@ts-ignore
              seriesPorDefecto={ejercicio.series}
              key={index}
            />
          ))
        )}

        <Button
          variant="default"
          className="w-full text-xs xl:text-[12pt]"
          onClick={() => router.push('/workouts/select-exercise')}
        >
          Add new exercise
        </Button>
      </div>
    </div>
  );
}

export default withAuth(create_new_workout);
