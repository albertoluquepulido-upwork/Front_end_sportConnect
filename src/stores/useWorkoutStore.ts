import { create } from 'zustand';

interface Exercise {
  name: string;
  description: string;
  series: {
    peso: number;
    repeticiones: number;
    acabado: boolean;
  }[];
  images: string;
}

type State = {
  name: string;
  description: string;
  ejercicios: Exercise[];
  duracion: number;
};

type Actions = {
  setName: (name: string) => void;
  setDescription: (description: string) => void;
  setEjercicios: (ejercicio: any) => void;
  setDuracion: (duracion: number) => void;
  removeEjercicio: (ejercicioName: string) => void;
  updateSeries: (ejercicioName: string, series: any) => void;
  clearEjercicios: () => void;
};

const useWorkoutStore = create<State & Actions>((set) => ({
  name: '',
  description: '',
  ejercicios: [],
  duracion: 0,
  setName: (name) => set(() => ({ name })),
  setDescription: (description) => set(() => ({ description })),
  setEjercicios: (ejercicio) =>
    set((state) => ({
      ejercicios:
        state.ejercicios.length > 0
          ? [...state.ejercicios, ejercicio]
          : ejercicio,
    })),
  setDuracion: (duracion) => set(() => ({ duracion })),
  removeEjercicio: (ejercicioName) =>
    set((state) => ({
      ejercicios: state.ejercicios.filter((ej) => ej.name !== ejercicioName),
    })),
  updateSeries: (ejercicioName, series) => {
    set((state) => ({
      ejercicios: state.ejercicios.map((ej) =>
        ej.name === ejercicioName ? { ...ej, series } : ej
      ),
    }));
  },
  clearEjercicios: () => set(() => ({ ejercicios: [] })),
}));

export default useWorkoutStore;
