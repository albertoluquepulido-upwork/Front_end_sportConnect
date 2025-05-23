import useWorkoutStore from '@/stores/useWorkoutStore';
import { useState, useEffect } from 'react';

const WorkoutExercise = ({ image, name, seriesPorDefecto }: any) => {
  const rutaImagen = `/images/exercises/${image}`;

  const deleteExercise = useWorkoutStore((state) => state.removeEjercicio);
  const updateSeries = useWorkoutStore((state) => state.updateSeries);

  const [series, setSeries] = useState(seriesPorDefecto);

  useEffect(() => {
    updateSeries(name, series);
  }, [series]);

  return (
    <section className="fondo-entrenamientos w-full items-start shadow-md">
      <div className={'flex w-full flex-row items-center justify-between'}>
        <div className="flex flex-row items-center gap-2 xl:gap-10">
          <img
            src={rutaImagen}
            alt="Exercise Image"
            className="h-10 w-10 rounded-full xl:h-30 xl:w-30"
          />
          <h3 className="text-[10pt] font-bold xl:text-[15pt]">{name}</h3>
        </div>
        <img
          src="/icons/trash.svg"
          alt="Borrar ejercicio"
          className="hover:cursor-pointer xl:h-8 xl:w-8"
          onClick={() => {
            deleteExercise(name);
          }}
        />
      </div>
      <table className="w-full border-separate border-spacing-y-2 text-center">
        <thead className="text-[9pt] font-normal">
          <tr className="xl:text-[12pt]">
            <th className="pb-2">Set</th>
            <th className="pb-2">Weight</th>
            <th className="pb-2">Reps</th>
            <th className="pb-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {series.map((serie: any, index: number) => (
            <tr
              key={index}
              className={
                'align-middle text-[9pt] font-normal shadow-sm ' +
                (serie.acabado ? ' bg-green-100' : 'bg-white')
              }
              draggable="true"
              onDragEnd={() => {
                const updatedSeries = [...series];
                console.log(updatedSeries);
                updatedSeries.splice(index, 1);
                setSeries(updatedSeries);
              }}
            >
              <td className="py-2 xl:text-[12pt]">{`${index + 1}`}</td>
              <td className="py-2">
                <input
                  type="text"
                  id={'weight' + index}
                  className="input-tarjeta-entrenamiento"
                  value={serie.peso}
                  onChange={(e) => {
                    const updatedSeries = [...series];
                    updatedSeries[index].peso = parseInt(e.target.value || '0');
                    setSeries(updatedSeries);
                  }}
                />
              </td>
              <td className="py-2">
                <input
                  type="text"
                  id={'reps' + index}
                  className="input-tarjeta-entrenamiento"
                  value={serie.repeticiones}
                  onChange={(e) => {
                    const updatedSeries = [...series];
                    updatedSeries[index].repeticiones = parseInt(
                      e.target.value || '0'
                    );
                    setSeries(updatedSeries);
                  }}
                />
              </td>
              <td className="flex justify-center py-2">
                <img
                  src="/icons/confirm.svg"
                  alt="Confirm"
                  className="hover:cursor-pointer xl:h-8 xl:w-8"
                  onClick={() => {
                    const updatedSeries = [...series];
                    updatedSeries[index].acabado =
                      !updatedSeries[index].acabado;
                    setSeries(updatedSeries);
                    console.log(updatedSeries);
                  }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        className="bg-primary-400 w-full rounded-md py-2 text-xs text-white hover:cursor-pointer xl:text-[12pt]"
        onClick={() => {
          setSeries([...series, { acabado: false, repeticiones: 0, peso: 0 }]);
        }}
      >
        New rep
      </button>
    </section>
  );
};

export default WorkoutExercise;
