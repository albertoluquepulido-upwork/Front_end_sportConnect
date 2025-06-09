'use client';

import { useRouter } from 'next/navigation';
import useWorkoutStore from '@/stores/useWorkoutStore';
import WorkoutExercise from '@/components/workouts/WorkoutExercise';
import { createNewWorkout } from '@/lib/WorkoutRequests';
import { withAuth } from '@/components/auth/withAuth';
import { toast } from 'sonner';

function create_new_workout() {
  const router = useRouter();

  const limpiarStore = () => {
    setName('');
    setDescription('');
    clearEjercicios();
  };

  // Zustand Store for the workout
  const name = useWorkoutStore((state) => state.name);
  const description = useWorkoutStore((state) => state.description);
  const ejercicios = useWorkoutStore((state) => state.ejercicios);
  const setName = useWorkoutStore((state) => state.setName);
  const setDescription = useWorkoutStore((state) => state.setDescription);
  const clearEjercicios = useWorkoutStore((state) => state.clearEjercicios);
  return (
    <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
      <div className="tablet:mx-10 laptop:mx-20 flex flex-col items-center gap-15 xl:gap-10">
        <section className="tablet:flex-row tablet:items-center flex w-full flex-col items-start justify-between gap-5">
          <div className="flex flex-row items-center gap-4">
            <img
              src="/icons/back-arrow.svg"
              alt="flecha-atras"
              className="h-7 w-7 hover:cursor-pointer xl:h-10 xl:w-10"
              onClick={() => {
                router.push('/workouts');
                limpiarStore();
              }}
            />
            <h1 className="font-inter text-[15pt] font-bold xl:text-[21pt]">
              Workouts
            </h1>
          </div>
          <button
            className="btn btn-neutral btn-dash hover:cursor-pointer xl:w-1/8 xl:text-[12pt]"
            onClick={async () => {
              const data = {
                nombre: name,
                descripcion: description,
                ejercicios: ejercicios,
                duracion: 120,
              };
              const response = await createNewWorkout(data);
              console.log(response);

              if (response.status === 201) {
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
          </button>
        </section>
        <section className="flex w-full flex-col items-start justify-start gap-5 xl:gap-5">
          <label htmlFor="name" className="label-crear-entrenamiento">
            Workout name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Workout name"
            className="input-crear-entrenamiento"
            value={name !== '' ? name : ''}
            onChange={(e) => setName(e.target.value)}
          />

          <label htmlFor="description" className="label-crear-entrenamiento">
            Workout description
          </label>
          <input
            type="text"
            id="description"
            placeholder="Workout description"
            className="input-crear-entrenamiento"
            value={description !== '' ? description : ''}
            onChange={(e) => setDescription(e.target.value)}
          />
        </section>
        {ejercicios.length === 0 ? (
          <section className="fondo-entrenamientos">
            <img
              src="/icons/logos/dumbbell.svg"
              alt="Logo"
              className="xl:h-15 xl:w-15"
            />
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
        <button
          className="btn btn-neutral btn-dash w-full text-xs xl:text-[12pt]"
          onClick={() => router.push('/workouts/select-exercise')}
        >
          Add new exercise
        </button>
      </div>
    </div>
  );
}

export default withAuth(create_new_workout);
