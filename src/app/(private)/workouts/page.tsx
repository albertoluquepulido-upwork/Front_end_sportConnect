'use client';

import React, { useEffect, useState } from 'react';
import { getWorkoutsByUserId } from '@/lib/WorkoutRequests';
import Workout from '@/components/workouts/Workout';
import { useRouter } from 'next/navigation';
import { withAuth } from '@/components/auth/withAuth';
import { Button } from '@/components/ui/button';

function Workouts() {
  const [entrenamientos, setEntrenamientos] = useState({ data: [] });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchEntrenamientos = async () => {
      try {
        const data = await getWorkoutsByUserId(null);
        setEntrenamientos(data);
      } catch (error) {
        console.error('Error al cargar entrenamientos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEntrenamientos();
  }, []);

  if (loading) {
    return (
      <div
        id="main_landing"
        className="flex h-full min-h-screen w-full flex-col items-center justify-center"
      >
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  return (
    <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
      <div className="tablet:mx-10 laptop:mx-20 flex flex-col items-center gap-15 xl:gap-10">
        <section className="fondo-entrenamientos flex w-full flex-col items-start gap-5 rounded-xl border-[0.00001vh] p-5 xl:gap-10">
          <h1 className="font-inter text-[15pt] font-bold xl:text-[21pt]">
            Workouts
          </h1>
          <Button
            variant="default"
            className="w-full text-xs xl:text-[12pt]"
            onClick={() => {
              router.push('/workouts/create-new-workout');
            }}
          >
            Create a new Workout
          </Button>
        </section>
        {
          //@ts-ignore
          entrenamientos.data.length === 0 ? (
            <section className="fondo-entrenamientos">
              <img
                src="/icons/logos/dumbbell.svg"
                alt="Logo"
                className="xl:h-15 xl:w-15"
              />
              <h3 className="font-semibold xl:text-[17pt]">Get Started!</h3>
              <p className="text-xs text-gray-400 xl:text-[12pt]">
                You haven created a workout yet!
              </p>
            </section>
          ) : (
            <section className="fondo-entrenamientos">
              <section className="flex w-full flex-col gap-5 xl:gap-10">
                <h2 className="items-start text-[12pt] font-bold xl:text-[19pt]">
                  Your Workouts
                </h2>
                {entrenamientos.data.map(
                  (entrenamiento, index) => (
                    console.log(entrenamiento),
                    (
                      <Workout
                        key={index}
                        //@ts-ignore
                        nombre={entrenamiento.nombre}
                        //@ts-ignore
                        descripcion={entrenamiento.descripcion}
                        //@ts-ignore
                        created_at={entrenamiento.created_at}
                        //@ts-ignore
                        ejercicios={entrenamiento.ejercicios}
                      />
                    )
                  )
                )}
              </section>
            </section>
          )
        }
      </div>
    </div>
  );
}

export default withAuth(Workouts);
