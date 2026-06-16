import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Brain, Trophy, RotateCcw, ChevronRight } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    question: '¿Cuál es el primer bloque que se recomienda completar en un Lean Canvas?',
    options: ['La Solución', 'El Problema', 'Las Métricas', 'Los Canales'],
    correct: 1,
    explanation: 'Siempre empieza por el Problema. Identificar claramente el dolor del cliente es la base de todo modelo de negocio exitoso.',
  },
  {
    id: 2,
    question: '¿Qué es la "Ventaja Injusta" en el Lean Canvas?',
    options: [
      'Un precio más bajo que la competencia',
      'Tener más dinero que los competidores',
      'Algo que no puede ser fácilmente copiado o comprado',
      'Una patente registrada',
    ],
    correct: 2,
    explanation: 'La Ventaja Injusta es una característica genuinamente difícil de replicar: acceso especial, datos únicos, comunidad consolidada o tecnología propietaria.',
  },
  {
    id: 3,
    question: '¿Cuántos bloques tiene el Lean Canvas?',
    options: ['7', '8', '9', '10'],
    correct: 2,
    explanation: 'El Lean Canvas tiene exactamente 9 bloques: Problema, Clientes, Propuesta de Valor, Solución, Canales, Ingresos, Costos, Métricas y Ventaja Injusta.',
  },
  {
    id: 4,
    question: '¿Quién creó el Lean Canvas?',
    options: ['Eric Ries', 'Alexander Osterwalder', 'Ash Maurya', 'Steve Blank'],
    correct: 2,
    explanation: 'Ash Maurya creó el Lean Canvas en 2010 como una adaptación del Business Model Canvas de Osterwalder, enfocada en startups.',
  },
  {
    id: 5,
    question: 'El bloque "Propuesta de Valor Única" responde principalmente a:',
    options: [
      '¿Cuánto cuesta tu producto?',
      '¿Por qué deberían elegirte a ti en lugar de la competencia?',
      '¿Qué canales de marketing usarás?',
      '¿Cuáles son tus costos fijos?',
    ],
    correct: 1,
    explanation: 'La Propuesta de Valor Única es el mensaje que explica qué te diferencia y por qué vale la pena tu producto. Debe ser claro, conciso y memorable.',
  },
  {
    id: 6,
    question: '¿Para qué tipo de organizaciones es especialmente útil el Lean Canvas?',
    options: [
      'Solo para grandes empresas multinacionales',
      'Startups y proyectos de innovación en etapa temprana',
      'Únicamente para negocios de tecnología',
      'Solo para negocios con más de 5 años de antigüedad',
    ],
    correct: 1,
    explanation: 'El Lean Canvas fue diseñado específicamente para startups y proyectos en etapas tempranas, donde las hipótesis cambian constantemente y se necesita agilidad.',
  },
];

interface QuizProps {
  onComplete: (score: number) => void;
}

export function Quiz({ onComplete }: QuizProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));

  const question = QUESTIONS[currentQ];
  const isCorrect = selectedAnswer === question.correct;

  const handleSelect = (idx: number) => {
    if (showFeedback) return;
    setSelectedAnswer(idx);
    setShowFeedback(true);
    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);
    if (idx === question.correct) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(q => q + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      const finalScore = score + (isCorrect ? 0 : 0); // already counted
      setFinished(true);
      onComplete(score);
    }
  };

  const handleReset = () => {
    setCurrentQ(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setFinished(false);
    setAnswers(Array(QUESTIONS.length).fill(null));
  };

  const pct = Math.round((score / QUESTIONS.length) * 100);

  return (
    <div className="max-w-3xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
          <Brain className="w-4 h-4" />
          <span className="text-sm font-medium">Quiz Interactivo</span>
        </div>
        <h2 className="text-4xl font-bold mb-4 text-foreground">¿Qué Tanto Aprendiste?</h2>
        <p className="text-lg text-muted-foreground">
          Pon a prueba tus conocimientos sobre Lean Canvas con estas 6 preguntas.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="bg-card rounded-2xl border border-border shadow-xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-4 border-b border-border">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-foreground">
                  Pregunta {currentQ + 1} de {QUESTIONS.length}
                </span>
                <span className="text-sm font-bold text-primary">
                  {score} correctas
                </span>
              </div>
              <div className="flex gap-1.5">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1.5 rounded-full transition-all ${
                      i < currentQ
                        ? answers[i] === QUESTIONS[i].correct ? 'bg-green-500' : 'bg-red-400'
                        : i === currentQ
                        ? 'bg-primary'
                        : 'bg-border'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Question */}
            <div className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQ}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h3 className="text-xl font-semibold text-foreground mb-6 leading-relaxed">
                    {question.question}
                  </h3>

                  <div className="space-y-3 mb-6">
                    {question.options.map((option, idx) => {
                      let style = 'border-border bg-card hover:border-primary/50 hover:bg-primary/5 cursor-pointer';
                      if (showFeedback) {
                        if (idx === question.correct) {
                          style = 'border-green-500 bg-green-50 cursor-default';
                        } else if (idx === selectedAnswer && idx !== question.correct) {
                          style = 'border-red-400 bg-red-50 cursor-default';
                        } else {
                          style = 'border-border bg-card/50 opacity-60 cursor-default';
                        }
                      } else if (selectedAnswer === idx) {
                        style = 'border-primary bg-primary/10 cursor-pointer';
                      }

                      return (
                        <motion.button
                          key={idx}
                          onClick={() => handleSelect(idx)}
                          whileHover={!showFeedback ? { scale: 1.01 } : {}}
                          whileTap={!showFeedback ? { scale: 0.99 } : {}}
                          className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${style}`}
                        >
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                            showFeedback && idx === question.correct
                              ? 'bg-green-500 text-white'
                              : showFeedback && idx === selectedAnswer && idx !== question.correct
                              ? 'bg-red-400 text-white'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {showFeedback && idx === question.correct ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : showFeedback && idx === selectedAnswer && idx !== question.correct ? (
                              <XCircle className="w-4 h-4" />
                            ) : (
                              String.fromCharCode(65 + idx)
                            )}
                          </div>
                          <span className="text-foreground font-medium">{option}</span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Feedback */}
                  <AnimatePresence>
                    {showFeedback && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`p-4 rounded-xl border mb-4 ${
                          isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          )}
                          <div>
                            <p className={`font-semibold mb-1 ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
                              {isCorrect ? '¡Correcto! 🎉' : 'Incorrecto'}
                            </p>
                            <p className="text-sm text-foreground/80">{question.explanation}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {showFeedback && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={handleNext}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-md"
                    >
                      {currentQ < QUESTIONS.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20 }}
            className="bg-card rounded-2xl border border-border shadow-xl overflow-hidden text-center"
          >
            <div className={`px-8 py-10 ${pct >= 80 ? 'bg-gradient-to-br from-green-500/10 to-primary/10' : pct >= 50 ? 'bg-gradient-to-br from-accent/10 to-primary/10' : 'bg-gradient-to-br from-red-500/10 to-accent/10'}`}>
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-6xl mb-4"
              >
                {pct >= 80 ? '🏆' : pct >= 50 ? '🎯' : '📚'}
              </motion.div>
              <h3 className="text-3xl font-bold text-foreground mb-2">
                {score} de {QUESTIONS.length} correctas
              </h3>
              <p className="text-lg text-muted-foreground mb-4">
                {pct >= 80 ? '¡Excelente! Eres un experto en Lean Canvas.' : pct >= 50 ? '¡Bien! Tienes una buena base. Sigue practicando.' : 'Sigue aprendiendo. ¡Puedes volver a intentarlo!'}
              </p>

              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border">
                <Trophy className={`w-5 h-5 ${pct >= 80 ? 'text-yellow-500' : pct >= 50 ? 'text-primary' : 'text-muted-foreground'}`} />
                <span className="font-bold text-foreground text-xl">{pct}%</span>
              </div>
            </div>

            <div className="p-6">
              {/* Answer review */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {QUESTIONS.map((q, i) => (
                  <div
                    key={q.id}
                    className={`p-3 rounded-lg border text-center ${
                      answers[i] === q.correct ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}
                  >
                    {answers[i] === q.correct ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto mb-1" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400 mx-auto mb-1" />
                    )}
                    <p className="text-xs font-medium text-foreground">P{i + 1}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Intentar de nuevo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
