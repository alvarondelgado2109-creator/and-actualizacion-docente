
"use client";

import { useState } from "react";

const questions = [
  {
    question: "¿Cuál es el principal propósito de la evaluación formativa?",
    options: [
      "Asignar una calificación final al estudiante.",
      "Identificar dificultades y retroalimentar el aprendizaje.",
      "Comparar el rendimiento entre estudiantes.",
      "Determinar quiénes deben repetir el grado.",
    ],
    correct: 1,
    explanation:
      "La evaluación formativa permite recoger evidencias, identificar avances y dificultades, y brindar retroalimentación para mejorar los aprendizajes.",
  },
  {
    question: "¿Qué elemento es fundamental en una competencia?",
    options: [
      "La memorización de conceptos.",
      "La repetición de procedimientos.",
      "La combinación de capacidades para resolver situaciones.",
      "La obtención de una nota aprobatoria.",
    ],
    correct: 2,
    explanation:
      "Una competencia implica combinar capacidades para lograr un propósito y actuar de manera pertinente ante una situación.",
  },
  {
    question: "¿Qué caracteriza a una situación significativa de aprendizaje?",
    options: [
      "Presenta un contexto que plantea un desafío para aprender.",
      "Consiste únicamente en copiar información.",
      "Evita relacionar los aprendizajes con la realidad.",
      "Se centra exclusivamente en una calificación.",
    ],
    correct: 0,
    explanation:
      "Una situación significativa plantea un contexto y un reto que movilizan los aprendizajes de los estudiantes.",
  },
  {
    question: "¿Qué permite la retroalimentación efectiva?",
    options: [
      "Señalar solamente los errores.",
      "Reemplazar la evaluación.",
      "Informar únicamente la nota obtenida.",
      "Orientar al estudiante para mejorar su desempeño.",
    ],
    correct: 3,
    explanation:
      "La retroalimentación brinda información útil para reconocer logros, comprender dificultades y mejorar el desempeño.",
  },
  {
    question: "¿Qué significa atender la diversidad en el aula?",
    options: [
      "Enseñar de una sola manera a todos.",
      "Reconocer las características y necesidades de los estudiantes.",
      "Separar a los estudiantes por sus calificaciones.",
      "Utilizar siempre las mismas actividades.",
    ],
    correct: 1,
    explanation:
      "Atender la diversidad implica reconocer las diferencias y ofrecer oportunidades de aprendizaje pertinentes para todos.",
  },
];

export default function SimuladoresPage() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const selected = answers[current];

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.correct ? 1 : 0),
    0
  );

  function chooseAnswer(option: number) {
    if (selected !== undefined) return;

    const updated = [...answers];
    updated[current] = option;
    setAnswers(updated);
  }

  function nextQuestion() {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent(current + 1);
    }
  }

  function restart() {
    setStarted(false);
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="text-2xl font-black text-blue-700">
            AND<span className="text-teal-500">.</span>
          </a>
          <span className="text-sm font-semibold text-slate-500">
            SIMULADORES
          </span>
        </div>
      </header>

      <section className="bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
            Tu preparación comienza aquí
          </span>
          <h1 className="text-4xl md:text-5xl font-black mt-6">
            Simuladores AND
          </h1>
          <p className="mt-4 max-w-2xl text-blue-100 text-lg">
            Practica, evalúa tus conocimientos y fortalece tu preparación
            para los concursos docentes.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        {!started ? (
          <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100">
            <div className="text-5xl mb-5">🎓</div>
            <h2 className="text-2xl font-bold">
              Simulacro de preparación docente
            </h2>
            <p className="text-slate-500 mt-3">
              Demuestra tus conocimientos con este primer simulacro de ejemplo.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-blue-50 rounded-2xl p-4">
                <p className="text-blue-700 font-bold text-2xl">
                  {questions.length}
                </p>
                <p className="text-sm text-slate-600">Preguntas</p>
              </div>
              <div className="bg-teal-50 rounded-2xl p-4">
                <p className="text-teal-700 font-bold text-2xl">100%</p>
                <p className="text-sm text-slate-600">
                  Corrección automática
                </p>
              </div>
            </div>

            <button
              onClick={() => setStarted(true)}
              className="mt-8 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl transition"
            >
              Comenzar simulacro →
            </button>
          </div>
        ) : finished ? (
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-3xl font-black">¡Simulacro finalizado!</h2>
            <p className="text-slate-500 mt-3">Este es tu resultado:</p>
            <p className="text-6xl font-black text-blue-700 my-6">
              {score}/{questions.length}
            </p>
            <p className="text-lg font-semibold">
              {Math.round((score / questions.length) * 100)}% de respuestas correctas
            </p>

            <div className="text-left mt-8 space-y-4">
              {questions.map((question, index) => (
                <div key={index} className="bg-slate-50 rounded-xl p-4">
                  <p className="font-bold">
                    {index + 1}. {question.question}
                  </p>
                  <p className="text-sm mt-2">
                    Tu respuesta: {question.options[answers[index]]}
                  </p>
                  <p className="text-sm text-teal-700 mt-1">
                    Respuesta correcta: {question.options[question.correct]}
                  </p>
                  <p className="text-sm text-slate-600 mt-2">
                    {question.explanation}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={restart}
              className="mt-8 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl"
            >
              Volver a intentar
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <div className="flex justify-between text-sm font-bold mb-3">
              <span>Pregunta {current + 1} de {questions.length}</span>
              <span className="text-blue-700">
                {Math.round(((current + 1) / questions.length) * 100)}%
              </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-3 mb-8">
              <div
                className="bg-gradient-to-r from-blue-600 to-teal-400 h-3 rounded-full transition-all"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="text-xl md:text-2xl font-bold leading-relaxed">
              {questions[current].question}
            </h2>

            <div className="space-y-3 mt-8">
              {questions[current].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => chooseAnswer(index)}
                  className={`w-full text-left border-2 rounded-xl p-4 transition ${
                    selected === index
                      ? "border-blue-600 bg-blue-50 text-blue-800"
                      : "border-slate-200 hover:border-teal-400 hover:bg-teal-50"
                  }`}
                >
                  <span className="font-bold mr-3">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>

            {selected !== undefined && (
              <div className="mt-6 bg-blue-50 rounded-xl p-4 text-sm text-blue-900">
                {selected === questions[current].correct
                  ? "¡Muy bien! Respuesta correcta."
                  : "Respuesta incorrecta. Revisa la explicación al finalizar."}
              </div>
            )}

            <button
              onClick={nextQuestion}
              disabled={selected === undefined}
              className="mt-8 w-full bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition"
            >
              {current === questions.length - 1
                ? "Finalizar simulacro"
                : "Siguiente pregunta →"}
            </button>
          </div>
        )}
      </section>

      <footer className="text-center py-8 text-sm text-slate-500">
        © 2026 AND – Actualización y Nivelación Docente
      </footer>
    </main>
  );
}
