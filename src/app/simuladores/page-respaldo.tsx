
"use client";

import { useState } from "react";

const questions = [
  {
    number: 26,
    topic: "Progresiones aritméticas",
    question:
      "En una avenida se plantan árboles en línea recta. El primero se encuentra a 12 metros de una fuente y los siguientes se ubican separados por 5 metros. ¿Qué expresión representa la distancia desde la fuente hasta el árbol ubicado en la posición n?",
    options: [
      "12 + 5(n - 1)",
      "12 + 5n",
      "5 + 12(n - 1)",
    ],
    correct: 0,
    explanation:
      "La distancia inicial es 12 metros. Desde el primer árbol hasta el árbol n existen n - 1 intervalos de 5 metros. Por ello, la expresión es 12 + 5(n - 1).",
  },
  {
    number: 27,
    topic: "Proporcionalidad",
    question:
      "Una tienda vende 24 cuadernos por S/ 48. Si todos tienen el mismo precio, ¿cuánto costarán 15 cuadernos?",
    options: [
      "S/ 24",
      "S/ 30",
      "S/ 36",
    ],
    correct: 1,
    explanation:
      "El precio unitario es 48 ÷ 24 = S/ 2. Por tanto, 15 cuadernos cuestan 15 × 2 = S/ 30.",
  },
  {
    number: 28,
    topic: "Inecuaciones lineales",
    question:
      "Un estudiante resuelve la inecuación -3x < 12 y obtiene x < -4. ¿Qué propiedad debe considerar para corregir su procedimiento?",
    options: [
      "Al sumar un mismo número en ambos miembros, cambia el sentido de la desigualdad.",
      "Al dividir entre un número positivo, cambia el sentido de la desigualdad.",
      "Al dividir ambos miembros entre un número negativo, se invierte el sentido de la desigualdad.",
    ],
    correct: 2,
    explanation:
      "Al dividir -3x < 12 entre -3, se debe invertir el signo de desigualdad. El resultado correcto es x > -4.",
  },
  {
    number: 29,
    topic: "Modelación con ecuaciones cuadráticas",
    question:
      "Un taller produce x mochilas. El costo total de producción es 300 + 10x soles y el precio de venta de cada mochila es 40 - x soles. ¿Qué ecuación permite calcular cuántas mochilas deben venderse para obtener una ganancia de S/ 300?",
    options: [
      "x(40 - x) - (300 + 10x) = 300",
      "x(40 - x) + (300 + 10x) = 300",
      "40 - x - 300 - 10x = 300",
    ],
    correct: 0,
    explanation:
      "La ganancia es igual al ingreso total menos el costo total. El ingreso es x(40 - x), por eso la ecuación es x(40 - x) - (300 + 10x) = 300.",
  },
  {
    number: 30,
    topic: "Ecuaciones cuadráticas",
    question:
      "Un estudiante transforma la ecuación x² - 5x = 14 en x(x - 5) = 0. ¿Cuál es el principal error cometido?",
    options: [
      "No reconoce que debe dividir todos los términos entre x.",
      "Aplica la propiedad del producto nulo sin haber igualado previamente a cero la expresión.",
      "Considera que una ecuación cuadrática solamente tiene una solución.",
    ],
    correct: 1,
    explanation:
      "La ecuación debe escribirse como x² - 5x - 14 = 0 antes de aplicar la propiedad del producto nulo. Factorizando: (x - 7)(x + 2) = 0.",
  },
  {
    number: 31,
    topic: "Interpretación de gráficos",
    question:
      "El precio de un producto en una ciudad fue de S/ 20 en 2020, S/ 30 en 2021, S/ 45 en 2022 y S/ 60 en 2023. ¿Cuál de las siguientes tareas exige analizar la rapidez de crecimiento del precio?",
    options: [
      "Identificar el precio registrado en 2021.",
      "Señalar el año en que se registró el precio más alto.",
      "Comparar los incrementos del precio entre los diferentes periodos.",
    ],
    correct: 2,
    explanation:
      "Para analizar la rapidez de crecimiento es necesario comparar cuánto aumentó el precio en cada intervalo de tiempo.",
  },
  {
    number: 32,
    topic: "Patrones geométricos",
    question:
      "Una secuencia de flechas gira siguiendo este orden: arriba, derecha, abajo, izquierda, y vuelve a repetirse. ¿En qué posición estará la flecha número 10?",
    options: [
      "Derecha",
      "Abajo",
      "Izquierda",
    ],
    correct: 1,
    explanation:
      "El patrón se repite cada cuatro posiciones. Como 10 dividido entre 4 deja residuo 2, la décima posición coincide con la segunda: derecha. Revisa: la secuencia es arriba (1), derecha (2), abajo (3), izquierda (4), arriba (5), derecha (6), abajo (7), izquierda (8), arriba (9), derecha (10).",
  },
  {
    number: 33,
    topic: "Conjunto solución de ecuaciones",
    question:
      "Un docente solicita resolver la ecuación x² - 9x = 0. ¿Cuál es el conjunto solución correcto?",
    options: [
      "{9}",
      "{0}",
      "{0, 9}",
    ],
    correct: 2,
    explanation:
      "Factorizamos: x(x - 9) = 0. Por la propiedad del producto nulo, x = 0 o x = 9. El conjunto solución es {0, 9}.",
  },
  {
    number: 34,
    topic: "Funciones exponenciales",
    question:
      "Una población de microorganismos se duplica cada hora. Si inicialmente hay 500 microorganismos, ¿qué expresión representa la cantidad después de x horas?",
    options: [
      "500 + 2x",
      "500 × 2ˣ",
      "500 × x²",
    ],
    correct: 1,
    explanation:
      "Como la cantidad se duplica cada hora, se multiplica la cantidad inicial por una potencia de base 2. La expresión es 500 × 2ˣ.",
  },
  {
    number: 35,
    topic: "Funciones cuadráticas",
    question:
      "La función cuadrática f(x) = x² - 4x - 12 representa una parábola. ¿En qué puntos corta al eje de las abscisas?",
    options: [
      "(-2, 0) y (6, 0)",
      "(2, 0) y (-6, 0)",
      "(0, -2) y (0, 6)",
    ],
    correct: 0,
    explanation:
      "Igualamos a cero: x² - 4x - 12 = 0. Factorizamos: (x - 6)(x + 2) = 0. Las raíces son 6 y -2, por lo que los puntos son (6, 0) y (-2, 0).",
  },
];

const letters = ["A", "B", "C"];

export default function SimuladoresPage() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null)
  );
  const [finished, setFinished] = useState(false);

  const selected = answers[current];

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.correct ? 1 : 0),
    0
  );

  const answered = answers.filter((answer) => answer !== null).length;
  const progress = (answered / questions.length) * 100;

  function chooseAnswer(option: number) {
    if (finished) return;

    const updated = [...answers];
    updated[current] = option;
    setAnswers(updated);
  }

  function restart() {
    setStarted(false);
    setCurrent(0);
    setAnswers(Array(questions.length).fill(null));
    setFinished(false);
  }

  function finishExam() {
    if (answered === questions.length) {
      setFinished(true);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
          <a href="/" className="text-2xl font-black text-blue-700">
            AND<span className="text-teal-500">.</span>
          </a>
          <span className="text-xs md:text-sm font-bold text-slate-500">
            SIMULADORES DOCENTES
          </span>
        </div>
      </header>

      <section className="bg-gradient-to-r from-blue-800 via-indigo-700 to-violet-700 text-white">
        <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
          <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm">
            Preparación para concursos docentes
          </span>
          <h1 className="text-3xl md:text-5xl font-black mt-6">
            Simuladores AND
          </h1>
          <p className="mt-4 max-w-2xl text-blue-100 text-base md:text-lg">
            Practica, evalúa tus conocimientos y fortalece tu preparación
            para los concursos de Nombramiento Docente.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-12">
        {!started ? (
          <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8 border border-slate-100">
            <div className="text-5xl mb-5">🎓</div>

            <p className="text-sm font-bold text-blue-700">
              SIMULACRO DE PRÁCTICA
            </p>

            <h2 className="text-2xl md:text-3xl font-black mt-2">
              Nombramiento Docente 2022
            </h2>

            <p className="text-slate-500 mt-2">
              Educación Básica Regular – Secundaria
            </p>

            <div className="mt-5 bg-blue-50 rounded-xl p-4">
              <p className="font-bold text-blue-900">Especialidad: Matemática</p>
              <p className="text-sm text-blue-800 mt-1">
                Bloque de práctica: preguntas 26 a 35 (10 preguntas adaptadas).
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-blue-50 rounded-2xl p-4">
                <p className="text-blue-700 font-black text-3xl">10</p>
                <p className="text-sm text-slate-600">Preguntas</p>
              </div>
              <div className="bg-teal-50 rounded-2xl p-4">
                <p className="text-teal-700 font-black text-3xl">A–C</p>
                <p className="text-sm text-slate-600">Tres alternativas</p>
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-500 space-y-1">
              <p>✓ Puedes cambiar tus respuestas antes de finalizar.</p>
              <p>✓ Recibirás tu puntaje y porcentaje de aciertos.</p>
              <p>✓ Podrás revisar la explicación de cada pregunta.</p>
            </div>

            <button
              onClick={() => setStarted(true)}
              className="mt-8 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl transition shadow-md"
            >
              Comenzar simulacro →
            </button>
          </div>
        ) : finished ? (
          <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🏆</div>
              <h2 className="text-3xl font-black">
                ¡Simulacro finalizado!
              </h2>
              <p className="text-slate-500 mt-3">
                Este es tu resultado:
              </p>

              <p className="text-6xl font-black text-blue-700 my-5">
                {score}/10
              </p>

              <p className="text-xl font-bold text-teal-700">
                {Math.round((score / questions.length) * 100)}% de respuestas correctas
              </p>

              <p className="text-sm text-slate-500 mt-2">
                Respondiste las 10 preguntas.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <h3 className="text-xl font-black">
                Revisión de respuestas
              </h3>

              {questions.map((question, index) => {
                const isCorrect = answers[index] === question.correct;

                return (
                  <div
                    key={question.number}
                    className="rounded-2xl border border-slate-200 p-4"
                  >
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-black">
                        Pregunta {question.number}
                      </p>
                      <span
                        className={`text-sm font-bold ${
                          isCorrect ? "text-green-700" : "text-red-600"
                        }`}
                      >
                        {isCorrect ? "Correcta" : "Incorrecta"}
                      </span>
                    </div>

                    <p className="text-xs text-blue-700 font-semibold mt-1">
                      {question.topic}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed">
                      {question.question}
                    </p>

                    <p className="text-sm mt-3">
                      Tu respuesta:{" "}
                      <strong>
                        {answers[index] !== null
                          ? `${letters[answers[index] as number]}. ${
                              question.options[answers[index] as number]
                            }`
                          : "Sin responder"}
                      </strong>
                    </p>

                    <p className="text-sm text-green-700 mt-2">
                      Respuesta correcta:{" "}
                      <strong>
                        {letters[question.correct]}.{" "}
                        {question.options[question.correct]}
                      </strong>
                    </p>

                    <div className="mt-3 bg-blue-50 rounded-xl p-3">
                      <p className="text-sm font-bold text-blue-900">
                        Explicación
                      </p>
                      <p className="text-sm text-blue-900 mt-1 leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={restart}
              className="mt-8 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl transition"
            >
              Volver a intentar
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-lg p-5 md:p-8">
            <div className="flex flex-wrap justify-between gap-2 text-sm font-bold mb-3">
              <span>
                Pregunta {questions[current].number} de 35
              </span>
              <span className="text-blue-700">
                {answered} de 10 respondidas
              </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-3 mb-7">
              <div
                className="bg-gradient-to-r from-blue-600 to-teal-400 h-3 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">
                {questions[current].topic}
              </span>
              <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                Matemática – Secundaria
              </span>
            </div>

            <h2 className="text-lg md:text-2xl font-bold leading-relaxed">
              {questions[current].question}
            </h2>

            <div className="space-y-3 mt-7">
              {questions[current].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => chooseAnswer(index)}
                  className={`w-full text-left border-2 rounded-xl p-4 transition ${
                    selected === index
                      ? "border-blue-600 bg-blue-50 text-blue-900"
                      : "border-slate-200 hover:border-teal-400 hover:bg-teal-50"
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-black mr-3 ${
                      selected === index
                        ? "bg-blue-700 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {letters[index]}
                  </span>
                  <span className="leading-relaxed">{option}</span>
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-500 mt-4">
              Puedes cambiar tu alternativa mientras no hayas finalizado.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-8">
              <button
                onClick={() => setCurrent(Math.max(0, current - 1))}
                disabled={current === 0}
                className="border border-slate-300 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-bold py-3 rounded-xl transition"
              >
                ← Anterior
              </button>

              {current < questions.length - 1 ? (
                <button
                  onClick={() => setCurrent(current + 1)}
                  className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition"
                >
                  Siguiente →
                </button>
              ) : (
                <button
                  onClick={finishExam}
                  disabled={answered !== questions.length}
                  className="bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition"
                >
                  Finalizar
                </button>
              )}
            </div>

            <div className="mt-7 border-t pt-5">
              <p className="text-sm font-bold text-slate-600 mb-3">
                Navegación de preguntas
              </p>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {questions.map((question, index) => (
                  <button
                    key={question.number}
                    onClick={() => setCurrent(index)}
                    className={`h-10 rounded-lg text-sm font-bold border ${
                      current === index
                        ? "bg-blue-700 text-white border-blue-700"
                        : answers[index] !== null
                        ? "bg-teal-50 text-teal-800 border-teal-300"
                        : "bg-white text-slate-600 border-slate-200"
                    }`}
                    title={`Ir a la pregunta ${question.number}`}
                  >
                    {question.number}
                  </button>
                ))}
              </div>
            </div>

            {answered === questions.length && (
              <button
                onClick={finishExam}
                className="mt-6 w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-4 rounded-xl transition"
              >
                Terminar y ver resultados
              </button>
            )}
          </div>
        )}
      </section>

      <footer className="text-center py-8 px-4 text-sm text-slate-500">
        © 2026 AND – Actualización y Nivelación Docente
        <p className="mt-1">
          Plataforma de práctica y preparación docente.
        </p>
      </footer>
    </main>
  );
}
