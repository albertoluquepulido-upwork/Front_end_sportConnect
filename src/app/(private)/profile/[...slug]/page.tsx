'use client';

import React, { useEffect, useState } from 'react';

import Workout from '@/components/workouts/Workout';
import {
  getFollowers,
  getProfile,
  getFollowed,
  checkSeguido,
  follow,
  unFollow,
} from '@/lib/profile';
import { getWorkoutsByUserId } from '@/lib/WorkoutRequests';

import { redirect } from 'next/navigation';
import { useParams } from 'next/navigation';

import { ChartRadarGridCircle } from '@/components/charts/chart1';
import { ChartPieDonutText } from '@/components/charts/chart2';
import { ChartLineDots } from '@/components/charts/chart3';
import { withAuth } from '@/components/auth/withAuth';

import { GetResponseUsuario, PostType, SetType } from '@/types/Types';
import { toast } from 'sonner';
import { ChartColumnBig, Clipboard, DumbbellIcon, Lock } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getUserPosts } from '@/lib/posts';
import Post from '@/components/posts/Post';

const muscleGroups = {
  arms: ['biceps', 'triceps', 'forearms'],
  chest: ['chest'],
  legs: [
    'quadriceps',
    'hamstrings',
    'calves',
    'adductors',
    'abductors',
    'glutes',
  ],
  shoulders: ['shoulders'],
  back: ['traps', 'middle back', 'lower back', 'lats'],
  core: ['abdominals'],
};

const months = {
  1: 'january',
  2: 'february',
  3: 'march',
  4: 'april',
  5: 'may',
  6: 'june',
  7: 'july',
  8: 'august',
  9: 'september',
  10: 'october',
  11: 'november',
  12: 'december',
};

function Profile() {
  const [loading, setLoading] = useState(true);

  const [usuario, setUsuario] = useState<GetResponseUsuario>();
  const [followers, setFollowers] = useState([]);
  const [followed, setFollowed] = useState([]);
  const [workouts, setWorkouts] = useState({ data: [] });
  const [seguido, setSeguido] = useState(false);
  const [posts, setPosts] = useState<PostType[]>([]);

  const searchParams = useParams();

  const [dataChart1, setDataChart1] = useState([
    { muscle: 'arms', sets: 0 },
    { muscle: 'chest', sets: 0 },
    { muscle: 'legs', sets: 0 },
    { muscle: 'shoulders', sets: 0 },
    { muscle: 'back', sets: 0 },
    { muscle: 'core', sets: 0 },
  ]);
  const [dataChart2, setDataChart2] = useState([
    { muscle: 'arms', weight: 0 },
    { muscle: 'chest', weight: 0 },
    { muscle: 'legs', weight: 0 },
    { muscle: 'shoulders', weight: 0 },
    { muscle: 'back', weight: 0 },
    { muscle: 'core', weight: 0 },
  ]);
  const [dataChart3, setDataChart3] = useState([
    { month: 'January', count: 0 },
    { month: 'February', count: 0 },
    { month: 'March', count: 0 },
    { month: 'April', count: 0 },
    { month: 'May', count: 0 },
    { month: 'June', count: 0 },
    { month: 'July', count: 0 },
    { month: 'Agust', count: 0 },
    { month: 'September', count: 0 },
    { month: 'October', count: 0 },
    { month: 'November', count: 0 },
    { month: 'December', count: 0 },
  ]);

  const handleFollow = async (seguido: boolean, id: number) => {
    try {
      if (!seguido) {
        await follow(id);
        toast.success('Followed succesfully', {
          description: new Date().toLocaleString(),
          action: {
            label: 'Close',
            onClick: () => console.log('Closed'),
          },
        });
        return true;
      } else {
        await unFollow(id);
        toast.success('Unfollowed succesfully', {
          description: new Date().toLocaleString(),
          action: {
            label: 'Close',
            onClick: () => console.log('Closed'),
          },
        });
        return false;
      }
    } catch (error) {
      console.error('Error while following/unfollowing user:', error);
    }
  };

  useEffect(() => {
    const fetchUsuario = async () => {
      setLoading(true);
      try {
        const usuarioResponse = await getProfile(searchParams.slug);

        setUsuario(usuarioResponse);
        setFollowers(await getFollowers(searchParams.slug));
        setFollowed(await getFollowed(searchParams.slug));
        setWorkouts(await getWorkoutsByUserId(searchParams.slug));
        setSeguido(await checkSeguido(searchParams.slug));
        setPosts(await getUserPosts(searchParams.slug));
      } catch (error) {
        console.log('Error while fetching user profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsuario();
  }, [followers, seguido]);

  useEffect(() => {
    const groupedReps = {
      arms: 0,
      chest: 0,
      legs: 0,
      shoulders: 0,
      back: 0,
      core: 0,
    };

    const groupedWeight = {
      arms: 0,
      chest: 0,
      legs: 0,
      shoulders: 0,
      back: 0,
      core: 0,
    };

    const worktOutsMonth = {
      january: 0,
      february: 0,
      march: 0,
      april: 0,
      may: 0,
      june: 0,
      july: 0,
      august: 0,
      september: 0,
      october: 0,
      november: 0,
      december: 0,
    };

    workouts.data.forEach((entrenamiento: any) => {
      const date = new Date(entrenamiento.created_at);

      //@ts-expect-error
      worktOutsMonth[months[date.getMonth() + 1]] += 1;

      entrenamiento.ejercicios.forEach((ejercicio: any) => {
        let sumaSets = 0;
        let sumaPeso = 0;

        ejercicio.series.forEach((set: SetType) => {
          sumaSets += set.repeticiones;
          sumaPeso += set.peso * set.repeticiones;
        });

        const primaryMuscle = ejercicio.primaryMuscles?.[0];

        if (primaryMuscle) {
          const muscleGroup = Object.keys(muscleGroups).find((group) =>
            muscleGroups[group as keyof typeof muscleGroups].includes(
              primaryMuscle
            )
          );

          if (muscleGroup) {
            groupedReps[muscleGroup as keyof typeof groupedReps] += sumaSets;
            groupedWeight[muscleGroup as keyof typeof groupedWeight] +=
              sumaPeso;
          }
        }
      });
    });

    const chart1Data = Object.entries(groupedReps).map(([muscle, sets]) => ({
      muscle,
      sets,
    }));

    const chart2Data = Object.entries(groupedWeight).map(
      ([muscle, weight]) => ({
        muscle,
        weight,
      })
    );

    const chart3Data = Object.entries(worktOutsMonth).map(([month, count]) => ({
      month,
      count,
    }));
    setDataChart1(chart1Data);
    setDataChart2(chart2Data);
    setDataChart3(chart3Data);
  }, [workouts]);

  if (loading) {
    return (
      <div
        id="main_landing"
        className="flex h-full min-h-screen w-full flex-col items-center justify-center"
      >
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  } else {
    //@ts-ignore
    if (usuario === 404) {
      redirect('/not-found');
    }
  }

  const handleDeleteWorkout = (id: number) => {
    setWorkouts((prev) => ({
      ...prev,
      data: prev.data.filter((w: any) => w.id !== id),
    }));
  };

  console.log(posts);

  // @ts-ignore
  return (
    <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
      <div className="tablet:mx-10 laptop:mx-20 flex flex-col items-center gap-5 xl:gap-10">
        <section className="border-b-border bg-card text-card-foreground flex w-full flex-col items-center gap-10 rounded-xl border-[0.00001vh] p-5 xl:flex-row">
          <section className="tablet:flex-row flex w-full flex-col items-center justify-start gap-4 xl:gap-10">
            <section className="avatar">
              <Avatar className="border-card-foreground h-10 w-10 rounded-full border-2 xl:h-20 xl:w-20">
                <AvatarImage
                  src={usuario?.data?.avatar}
                  alt={usuario?.data?.nombre_usuario}
                />
                <AvatarFallback className="rounded-lg">
                  {usuario?.data?.nombre_usuario}
                </AvatarFallback>
              </Avatar>
            </section>
            <h1 className="text-lg font-bold xl:text-2xl">
              {
                //@ts-ignore
                usuario.data.nombre_usuario
              }
            </h1>
            {
              //@ts-ignore
              usuario.data.propietario === false ? (
                <Button
                  variant="default"
                  className="justify-self-end"
                  onClick={() => {
                    //@ts-ignore
                    setSeguido(handleFollow(seguido, usuario.data.id));
                  }}
                >
                  {seguido ? 'Unfollow' : 'Follow'}
                </Button>
              ) : (
                <></>
              )
            }
          </section>
          <section className="flex w-full flex-row items-center justify-between gap-2">
            <section className="flex flex-col items-center justify-center gap-2">
              <h1 className="text-xs font-bold xl:text-xl">Workouts</h1>
              <p className="text-xs xl:text-lg">{workouts.data.length}</p>
            </section>

            <section className="flex flex-col items-center justify-center gap-2">
              <h1 className="text-xs font-bold xl:text-lg">Followers</h1>
              <p className="text-xs xl:text-lg">{followers}</p>
            </section>

            <section className="flex flex-col items-center justify-center gap-2">
              <h1 className="text-xs font-bold xl:text-lg">Followed</h1>
              <p className="text-xs xl:text-lg">{followed}</p>
            </section>
          </section>
        </section>

        {
          //@ts-ignore
          usuario.data.visibilidad === false &&
          //@ts-ignore
          usuario.data.propietario === false ? (
            <section className="fondo-entrenamientos">
              <Lock />
              <h3 className="font-semibold xl:text-[17pt]">
                This user is private
              </h3>
              <p className="text-xs text-gray-400 xl:text-[12pt]">
                You need to follow this user to see their workouts
              </p>
            </section>
          ) : (
            <section className="flex w-full flex-col gap-10">
              {workouts.data.length === 0 ? (
                <section className="fondo-entrenamientos">
                  <ChartColumnBig className="h-12 w-12 xl:h-16 xl:w-16"></ChartColumnBig>
                  <h3 className="font-semibold xl:text-[17pt]">
                    There is no charts available!
                  </h3>
                  <p className="text-xs text-gray-400 xl:text-[12pt]">
                    Create a workout to see your charts
                  </p>
                </section>
              ) : (
                <section className="flex w-full flex-col items-center justify-center gap-5 rounded-xl xl:gap-10">
                  <section className="flex w-full flex-col items-center justify-center gap-5 xl:flex-row">
                    <ChartRadarGridCircle
                      data={dataChart1}
                    ></ChartRadarGridCircle>
                    <ChartPieDonutText data={dataChart2}></ChartPieDonutText>
                  </section>
                  <ChartLineDots data={dataChart3}></ChartLineDots>
                </section>
              )}

              <Tabs defaultValue="workout">
                <TabsList className="bg-primary/20 border-b-card justify-between">
                  <TabsTrigger value="workout" className="w-full">
                    Workouts
                  </TabsTrigger>
                  <TabsTrigger value="posts" className="w-full">
                    Posts
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="workout" className="fondo-entrenamientos">
                  {
                    //@ts-ignore
                    workouts.data.length === 0 ? (
                      <section className="flex w-full flex-col items-center justify-center gap-5">
                        <DumbbellIcon className="h-12 w-12 xl:h-16 xl:w-16" />
                        <h3 className="font-semibold xl:text-[17pt]">
                          Bad news!
                        </h3>
                        <p className="text-xs text-gray-400 xl:text-[12pt]">
                          This user hasn't created a workout yet!
                        </p>
                      </section>
                    ) : (
                      <section className="flex w-full flex-col gap-5 xl:gap-10">
                        <h2 className="mt-5 items-start text-[12pt] font-bold xl:text-[19pt]">
                          {usuario?.data?.nombre_usuario} Workouts
                        </h2>
                        {workouts.data.map((entrenamiento, index) => (
                          <Workout
                            key={index}
                            //@ts-ignore
                            id={entrenamiento.id}
                            //@ts-ignore
                            nombre={entrenamiento.nombre}
                            //@ts-ignore
                            descripcion={entrenamiento.descripcion}
                            //@ts-ignore
                            created_at={entrenamiento.created_at}
                            //@ts-ignore
                            ejercicios={entrenamiento.ejercicios}
                            propietario={usuario?.data?.propietario}
                            onDelete={handleDeleteWorkout}
                          />
                        ))}
                      </section>
                    )
                  }
                </TabsContent>
                <TabsContent value={'posts'}>
                  {
                    //@ts-ignore
                    posts.length === 0 ? (
                      <section className="fondo-entrenamientos">
                        <Clipboard className="h-12 w-12"></Clipboard>
                        <h3 className="font-semibold xl:text-[17pt]">
                          Bad news!
                        </h3>
                        <p className="text-xs text-gray-400 xl:text-[12pt]">
                          This user hasn't posted anything yet!
                        </p>
                      </section>
                    ) : (
                      <section className="mt-5 flex w-full flex-col gap-2 xl:gap-5">
                        <h2 className="items-start text-[12pt] font-bold xl:text-[19pt]">
                          {usuario?.data?.nombre_usuario} Posts
                        </h2>
                        {posts.map((post, index) => (
                          <Post
                            key={index}
                            {...post}
                            propietario={usuario?.data?.propietario}
                          />
                        ))}
                      </section>
                    )
                  }
                </TabsContent>
              </Tabs>
            </section>
          )
        }
      </div>
    </div>
  );
}

export default withAuth(Profile);
