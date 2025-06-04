const exercise = ({ name, primaryMuscle, instructions, images }: any) => {
  const ruta = `/images/exercises/${images[0]}`;

  return (
    <section className="fondo-entrenamientos flex-start hover: w-full flex-row gap-4 p-4 shadow-md transition-all duration-300 hover:my-10 hover:cursor-pointer hover:bg-gray-100">
      <img
        src={ruta}
        alt="Imagen del ejercicio"
        className="h-15 w-15 rounded-full xl:h-50 xl:w-50"
      />
      <div className="flex h-full flex-col justify-between xl:gap-4">
        <h3 className="text-[12pt] font-bold xl:text-[15pt]">{name}</h3>
        <ul className="hidden xl:inline-block">
          {instructions.map((instruction: string, index: number) => (
            <li key={index} className="text-[9pt] text-gray-500">
              {index + 1}. {instruction}
            </li>
          ))}
        </ul>
        <p className="text-[10pt] text-gray-400">
          Primary Muscles: {primaryMuscle[0]}
        </p>
      </div>
    </section>
  );
};

export default exercise;
