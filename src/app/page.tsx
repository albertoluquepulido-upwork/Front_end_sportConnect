import React from 'react';
import Header from '../components/Header';  // Asegúrate de ajustar la ruta si es necesario
import Footer from '../components/Footer';

export default function Home() {
  return (
      <div>
      <main className="flex-grow">
      <h1>Bienvenido a mi aplicación</h1>
      <p>Esta es la página principal de mi aplicación.</p>
        <p>¡Explora y disfruta!</p>
      </main>
      </div>
  );
}
