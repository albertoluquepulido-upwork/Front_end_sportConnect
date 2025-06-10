'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  getFilteredExercises,
  getCategories,
  getMuscles,
  getEquipment,
  getForce,
} from '@/lib/WorkoutRequests';
import Exercise from '@/components/workouts/Exercise';
import useWorkoutStore from '@/stores/useWorkoutStore';
import { withAuth } from '@/components/auth/withAuth';
import { ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function SelectExercise() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [ejercicios, setEjercicios] = useState<any[]>([]);
  const [elementosVisibles, setElementosVisibles] = useState(25);
  const [hayMas, setHayMas] = useState(true);

  // Estados para los filtros
  const [categories, setCategories] = useState<string[]>([]);
  const [muscles, setMuscles] = useState<string[]>([]);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [forceTypes, setForceTypes] = useState<string[]>([]);

  // Filtros seleccionados
  const [selectedFilters, setSelectedFilters] = useState({
    category: '',
    muscle: '',
    equipment: '',
    force: '',
  });

  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearchText(searchText);
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchText]);

  const ejerciciosWorkout = useWorkoutStore((state) => state.ejercicios);
  const setEjerciciosWorkout = useWorkoutStore((state) => state.setEjercicios);

  const ultimoElementoRef = useRef<IntersectionObserver | null>(null);
  const observadorRef = useCallback(
    (nodo: HTMLElement | null) => {
      if (loading) return;

      if (ultimoElementoRef.current) {
        ultimoElementoRef.current.disconnect();
      }

      ultimoElementoRef.current = new IntersectionObserver((entradas) => {
        if (entradas[0].isIntersecting && hayMas) {
          setElementosVisibles((prevElementos) => {
            const nuevaCantidad = prevElementos + 25;
            setHayMas(nuevaCantidad < ejercicios.length);
            return nuevaCantidad;
          });
        }
      });

      if (nodo) {
        ultimoElementoRef.current.observe(nodo);
      }
    },
    [loading, hayMas]
  );

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [categoriesData, musclesData, equipmentData, forceData] =
          await Promise.all([
            getCategories(),
            getMuscles(),
            getEquipment(),
            getForce(),
          ]);

        setCategories(categoriesData.filter((x: any) => x));
        setMuscles(musclesData.filter((x: any) => x));
        setEquipment(equipmentData.filter((x: any) => x));
        setForceTypes(forceData.filter((x: any) => x));

        const ejerciciosData = await getFilteredExercises(selectedFilters);
        const todosEjercicios = ejerciciosData.data.data;

        const filtrados = todosEjercicios.filter((ejercicio: any) =>
          ejercicio.name
            .toLowerCase()
            .includes(debouncedSearchText.toLowerCase())
        );

        setEjercicios(filtrados);
        setHayMas(filtrados.length > 25);
      } catch (error) {
        console.error('Error al cargar datos:', error);
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [selectedFilters, debouncedSearchText]);

  const handleFilterChange = (filterType: string, value: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
    setElementosVisibles(25);
  };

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
        <section className="flex w-full flex-row items-center justify-between gap-5">
          <div className="flex flex-row items-center gap-4">
            <ArrowLeft onClick={() => router.back()} />
            <h1 className="font-inter text-[15pt] font-bold xl:text-[21pt]">
              Select Exercises
            </h1>
          </div>
        </section>

        {/* Search input */}
        <div className="my-4 flex w-full flex-col items-start gap-4">
          <Label htmlFor={'search'}>Search by name</Label>
          <Input
            type="text"
            id="search"
            placeholder="Search exercise by name..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setElementosVisibles(25);
            }}
            className="w-full rounded-md border p-2"
          />
        </div>

        {/* Filtros */}
        <section className="grid w-full grid-cols-2 gap-4 md:grid-cols-4">
          <select
            className="rounded-md border p-2"
            value={selectedFilters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            <option value="">All the categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {capitalizeFirstLetter(category)}
              </option>
            ))}
          </select>

          <select
            className="rounded-md border p-2"
            value={selectedFilters.muscle}
            onChange={(e) => handleFilterChange('muscle', e.target.value)}
          >
            <option value="">All the muscles</option>
            {muscles.map((muscle) => (
              <option key={muscle} value={muscle}>
                {muscle}
              </option>
            ))}
          </select>

          <select
            className="rounded-md border p-2"
            value={selectedFilters.equipment}
            onChange={(e) => handleFilterChange('equipment', e.target.value)}
          >
            <option value="">All the equipment</option>
            {equipment.map((item) => (
              <option key={item} value={item}>
                {capitalizeFirstLetter(item)}
              </option>
            ))}
          </select>

          <select
            className="rounded-md border p-2"
            value={selectedFilters.force}
            onChange={(e) => handleFilterChange('force', e.target.value)}
          >
            <option value="">All the force types</option>
            {forceTypes.map((force) => (
              <option key={force} value={force}>
                {force !== null ? capitalizeFirstLetter(force) : force}
              </option>
            ))}
          </select>
        </section>

        {/* Lista de ejercicios */}
        <section className="fondo-entrenamientos items-start gap-4">
          <h3 className="text-[14pt] font-bold xl:text-[17pt]">Exercises</h3>
          {ejercicios.length === 0 ? (
            <p className="text-gray-500">
              There are no exercises available with the selected filters.
            </p>
          ) : (
            ejercicios.slice(0, elementosVisibles).map((ejercicio, index) => (
              <div
                key={index}
                ref={index === elementosVisibles - 1 ? observadorRef : null}
                className="w-full"
                onClick={() => {
                  const ejercicioFormateado = {
                    name: ejercicio.name,
                    primaryMuscles: ejercicio.primaryMuscles,
                    series: [
                      {
                        peso: 0,
                        repeticiones: 0,
                        acabado: false,
                      },
                    ],
                    image: ejercicio.images[0],
                  };

                  if (ejerciciosWorkout.length === 0) {
                    setEjerciciosWorkout([ejercicioFormateado]);
                  } else {
                    //@ts-ignore
                    setEjerciciosWorkout(ejercicioFormateado);
                  }

                  router.push('/workouts/create-new-workout');
                }}
              >
                <Exercise
                  instructions={ejercicio.instructions}
                  name={ejercicio.name}
                  primaryMuscle={ejercicio.primaryMuscles}
                  images={ejercicio.images}
                />
              </div>
            ))
          )}
          {loading && <div>Loading more exercises...</div>}
        </section>
      </div>
    </div>
  );
}

export default withAuth(SelectExercise);
