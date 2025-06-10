'use client';

import * as React from 'react';
import { Play, Pause, RotateCcw, Plus, Minus, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';

export function Temporizador() {
  const [initialMinutes, setInitialMinutes] = React.useState(5);
  const [remainingSeconds, setRemainingSeconds] = React.useState(
    initialMinutes * 60
  );

  const alarmSound = new Audio('/sound/alarm.ogg');

  const [isRunning, setIsRunning] = React.useState(false);
  const [hasFinished, setHasFinished] = React.useState(false);

  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && remainingSeconds > 0) {
      interval = setInterval(() => {
        setRemainingSeconds((prev) => prev - 1);
      }, 1000);
    } else if (remainingSeconds === 0 && isRunning) {
      setIsRunning(false);
      setHasFinished(true);
      // Reproducir sonido
      alarmSound
        .play()
        .catch((e) => console.error('Error al reproducir sonido:', e));
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, remainingSeconds]);

  React.useEffect(() => {
    // Resetear el estado de finalizado cuando se cambia el tiempo
    setHasFinished(false);
  }, [remainingSeconds]);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${secs}`;
  };

  const handleMinutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const minutes = Math.max(0, parseInt(e.target.value) || 0);
    setInitialMinutes(minutes);
    setRemainingSeconds(minutes * 60);
    setIsRunning(false);
  };

  const adjustTime = (seconds: number) => {
    const newTime = Math.max(0, remainingSeconds + seconds);
    setRemainingSeconds(newTime);
    // Actualizar también los minutos iniciales si no está en marcha
    if (!isRunning) {
      setInitialMinutes(Math.floor(newTime / 60));
    }
  };

  const resetTimer = () => {
    setRemainingSeconds(initialMinutes * 60);
    setIsRunning(false);
    setHasFinished(false);
    alarmSound.pause();
    alarmSound.currentTime = 0;
  };

  const toggleTimer = () => {
    if (remainingSeconds === 0) {
      resetTimer();
    }
    setIsRunning((prev) => !prev);
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">
          <Clock />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Temporizador</DrawerTitle>
            <DrawerDescription>
              {hasFinished
                ? '¡Tiempo completado!'
                : 'Establece el tiempo para tu entrenamiento.'}
            </DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col items-center gap-4 p-4 pb-0">
            <div className="mb-4 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => adjustTime(-10)}
                  disabled={isRunning || remainingSeconds <= 10}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm">-10s</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="minutes"
                  type="number"
                  min="0"
                  max="120"
                  value={initialMinutes}
                  onChange={handleMinutesChange}
                  className="w-16 rounded border px-2 py-1"
                  disabled={isRunning}
                />
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => adjustTime(10)}
                  disabled={isRunning}
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <span className="text-sm">+10s</span>
              </div>
            </div>

            <div
              className={`text-6xl font-bold tracking-tighter ${hasFinished ? 'animate-pulse text-red-500' : ''}`}
            >
              {formatTime(remainingSeconds)}
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant={hasFinished ? 'secondary' : 'default'}
                size="icon"
                onClick={toggleTimer}
              >
                {isRunning ? <Pause /> : <Play />}
              </Button>
              <Button variant="outline" size="icon" onClick={resetTimer}>
                <RotateCcw />
              </Button>
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Cerrar</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
