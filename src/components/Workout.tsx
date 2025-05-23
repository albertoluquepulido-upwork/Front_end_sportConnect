import useWorkoutStore from '@/stores/useWorkoutStore';
import { useRouter } from 'next/navigation';

const formatDate = (created_at: string) => {
  const date = new Date(created_at);

  // Array de meses en español en minúsculas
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

const Workout = ({ nombre, descripcion, ejercicios, created_at }: any) => {
  const router = useRouter();

  const setName = useWorkoutStore((state) => state.setName);
  const setDescription = useWorkoutStore((state) => state.setDescription);
  const setEjercicios = useWorkoutStore((state) => state.setEjercicios);

  return (
    <section className="flex flex-col gap-5 rounded-xl border-[0.00001vh] border-gray-300 bg-white p-4">
      <div className="flex w-full flex-row items-center justify-between gap-4">
        <h3 className="text-sm font-bold xl:text-[17pt]">{nombre}</h3>
        <p className="text-[6pt] text-gray-400 xl:text-[9pt]">
          {formatDate(created_at)}
        </p>
      </div>
      <p className="text-[9pt] text-gray-500 xl:text-[12pt]">{descripcion}</p>
      <button
        className="bg-primary-400 rounded-md py-2 text-xs text-white hover:cursor-pointer xl:text-[12pt]"
        onClick={() => {
          setName(nombre);
          setDescription(descripcion);
          setEjercicios(ejercicios);

          router.push('/workouts/create-new-workout?mode=edit');
        }}
      >
        See Workout
      </button>
    </section>
  );
};

export default Workout;
