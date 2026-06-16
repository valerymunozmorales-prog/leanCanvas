import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lightbulb, Users, Target, Wrench, Radio, DollarSign,
  TrendingDown, BarChart3, Zap, ChevronRight, CheckCircle2, ArrowRight
} from 'lucide-react';

const APP_EXAMPLE = {
  name: 'NoteSync',
  tagline: 'App de organización de apuntes estudiantiles',
  blocks: [
    {
      id: 'problem',
      title: 'Problema',
      icon: Lightbulb,
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
      content: 'Los estudiantes pierden horas buscando apuntes dispersos, no pueden colaborar en tiempo real y sus notas manuales no son búsquedas.',
      tip: '💡 Siempre empieza por el problema. Sin un problema real, no hay negocio.',
    },
    {
      id: 'customers',
      title: 'Segmento de Clientes',
      icon: Users,
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600',
      content: 'Estudiantes universitarios de 18-25 años en carreras STEM. Early adopters: delegados de clase y estudiantes con más de 5 materias.',
      tip: '🎯 Cuanto más específico seas, más fácil validar y llegar a tus clientes.',
    },
    {
      id: 'value-proposition',
      title: 'Propuesta de Valor',
      icon: Target,
      color: 'bg-teal-50 border-teal-200',
      iconColor: 'text-teal-600',
      content: '"La forma más rápida de convertir apuntes desordenados en conocimiento organizado y compartible con tu clase."',
      tip: '✨ Tu UVP debe poder leerse en 10 segundos y resonar con tu cliente ideal.',
    },
    {
      id: 'solution',
      title: 'Solución',
      icon: Wrench,
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
      content: 'App móvil con OCR para digitalizar apuntes escritos, IA para organización automática por temas y función de colaboración en tiempo real.',
      tip: '🔨 Define solo las 3 características principales de tu MVP (versión mínima).',
    },
    {
      id: 'channels',
      title: 'Canales',
      icon: Radio,
      color: 'bg-orange-50 border-orange-200',
      iconColor: 'text-orange-600',
      content: 'Instagram/TikTok con contenido educativo, embajadores de marca en campus universitarios y recomendaciones boca a boca.',
      tip: '📡 Los mejores canales al inicio son gratuitos y de alto impacto personal.',
    },
    {
      id: 'revenue',
      title: 'Fuentes de Ingresos',
      icon: DollarSign,
      color: 'bg-emerald-50 border-emerald-200',
      iconColor: 'text-emerald-600',
      content: 'Freemium: versión gratuita básica + suscripción premium $4.99/mes con almacenamiento ilimitado y funciones avanzadas de IA.',
      tip: '💰 El modelo Freemium funciona bien cuando el producto tiene valor claro desde la versión gratuita.',
    },
    {
      id: 'costs',
      title: 'Estructura de Costos',
      icon: TrendingDown,
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600',
      content: 'Servidores cloud AWS ($300/mes), salarios de 2 desarrolladores ($8,000/mes), marketing digital ($500/mes).',
      tip: '📊 Conocer tus costos fijos vs variables te ayuda a calcular tu punto de equilibrio.',
    },
    {
      id: 'metrics',
      title: 'Métricas Clave',
      icon: BarChart3,
      color: 'bg-indigo-50 border-indigo-200',
      iconColor: 'text-indigo-600',
      content: 'DAU (usuarios activos diarios), tasa de conversión a premium (objetivo 5%), tiempo en app (>15 min/día) y NPS.',
      tip: '📈 Elige máximo 3-5 métricas. Más métricas = menos enfoque.',
    },
    {
      id: 'advantage',
      title: 'Ventaja Injusta',
      icon: Zap,
      color: 'bg-pink-50 border-pink-200',
      iconColor: 'text-pink-600',
      content: 'Modelo de IA propietario entrenado con 50,000+ apuntes universitarios reales. Precisión del 95% en reconocimiento de ecuaciones matemáticas.',
      tip: '⚡ La ventaja injusta es lo que NO pueden copiar fácilmente. Datos, comunidad y marca son ejemplos.',
    },
  ],
};

const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8];

interface InteractiveCanvasBuilderProps {
  onComplete?: () => void;
}

export function InteractiveCanvasBuilder({ onComplete }: InteractiveCanvasBuilderProps) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showComplete, setShowComplete] = useState(false);

  const handleRevealNext = () => {
    if (revealedCount < APP_EXAMPLE.blocks.length) {
      setRevealedCount(revealedCount + 1);
      setSelectedIdx(revealedCount);
    }
    if (revealedCount + 1 === APP_EXAMPLE.blocks.length) {
      setTimeout(() => {
        setShowComplete(true);
        onComplete?.();
      }, 600);
    }
  };

  const handleReset = () => {
    setRevealedCount(0);
    setSelectedIdx(null);
    setShowComplete(false);
  };

  const selectedBlock = selectedIdx !== null ? APP_EXAMPLE.blocks[selectedIdx] : null;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
          <Wrench className="w-4 h-4" />
          <span className="text-sm font-medium">Caso Práctico Interactivo</span>
        </div>
        <h2 className="text-4xl font-bold mb-4 text-foreground">Construyamos un Lean Canvas Juntos</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Sigue el proceso real de construcción de un Lean Canvas para <strong>NoteSync</strong>, una app de organización de apuntes estudiantiles.
          Haz clic en "Siguiente Bloque" para revelar cada parte en el orden recomendado.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Canvas Grid */}
        <div className="lg:col-span-3">
          <div className="bg-card rounded-2xl border border-border shadow-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-foreground text-lg">{APP_EXAMPLE.name}</h3>
                <p className="text-sm text-muted-foreground">{APP_EXAMPLE.tagline}</p>
              </div>
              <div className="text-sm font-medium text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
                {revealedCount}/{APP_EXAMPLE.blocks.length} bloques
              </div>
            </div>

            {/* Progress track */}
            <div className="mb-5 h-1.5 bg-border rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                animate={{ width: `${(revealedCount / APP_EXAMPLE.blocks.length) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {ORDER.map((blockIdx) => {
                const block = APP_EXAMPLE.blocks[blockIdx];
                const isRevealed = blockIdx < revealedCount;
                const isSelected = selectedIdx === blockIdx;
                const Icon = block.icon;
                const revealOrder = ORDER.indexOf(blockIdx);

                return (
                  <motion.button
                    key={block.id}
                    onClick={() => isRevealed && setSelectedIdx(blockIdx)}
                    disabled={!isRevealed}
                    whileHover={isRevealed ? { scale: 1.02, y: -2 } : {}}
                    whileTap={isRevealed ? { scale: 0.98 } : {}}
                    className={`relative p-3.5 rounded-xl border-2 text-left transition-all min-h-[100px] ${
                      isRevealed
                        ? isSelected
                          ? `${block.color} shadow-lg ring-2 ring-primary`
                          : `${block.color} hover:shadow-md cursor-pointer`
                        : 'border-dashed border-border bg-muted/30 cursor-not-allowed'
                    }`}
                  >
                    {/* Order indicator */}
                    <div className={`absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isRevealed ? 'bg-white/80 text-foreground' : 'bg-border/50 text-muted-foreground'
                    }`}>
                      {revealOrder + 1}
                    </div>

                    <AnimatePresence mode="wait">
                      {isRevealed ? (
                        <motion.div
                          key="revealed"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ type: 'spring', damping: 15 }}
                        >
                          <div className={`w-8 h-8 rounded-lg bg-white/70 flex items-center justify-center mb-2`}>
                            <Icon className={`w-4 h-4 ${block.iconColor}`} />
                          </div>
                          <p className="text-xs font-semibold text-foreground mb-1">{block.title}</p>
                          <p className="text-[10px] text-foreground/60 leading-tight line-clamp-3">{block.content}</p>
                          {isSelected && (
                            <div className="mt-2 flex items-center gap-1 text-[10px] text-primary font-medium">
                              <CheckCircle2 className="w-3 h-3" />
                              Activo
                            </div>
                          )}
                        </motion.div>
                      ) : (
                        <motion.div
                          key="hidden"
                          className="flex flex-col items-center justify-center h-full pt-3 text-muted-foreground/40"
                        >
                          <div className="w-8 h-8 rounded-lg bg-border/50 flex items-center justify-center mb-2">
                            <Icon className="w-4 h-4" />
                          </div>
                          <p className="text-[10px] text-center">{block.title}</p>
                          <p className="text-[10px] text-center opacity-60">Pendiente</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-5 flex gap-3">
              {!showComplete ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleRevealNext}
                  disabled={revealedCount >= APP_EXAMPLE.blocks.length}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-all shadow-md"
                >
                  {revealedCount === 0 ? 'Comenzar' : revealedCount >= APP_EXAMPLE.blocks.length ? '¡Canvas Completo!' : 'Siguiente Bloque'}
                  {revealedCount < APP_EXAMPLE.blocks.length && <ArrowRight className="w-4 h-4" />}
                </motion.button>
              ) : (
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 border-2 border-primary text-primary rounded-xl font-medium hover:bg-primary/5 transition-colors"
                >
                  Reiniciar
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedBlock ? (
              <motion.div
                key={selectedBlock.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-card rounded-2xl border border-border shadow-xl p-6 sticky top-24"
              >
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${selectedBlock.color} mb-4`}>
                  <selectedBlock.icon className={`w-4 h-4 ${selectedBlock.iconColor}`} />
                  <span className="text-sm font-semibold text-foreground">{selectedBlock.title}</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Contenido del bloque</p>
                    <p className="text-foreground/80 leading-relaxed text-sm">{selectedBlock.content}</p>
                  </div>

                  <div className="p-4 bg-accent/5 rounded-xl border border-accent/20">
                    <p className="text-sm text-foreground/80 leading-relaxed">{selectedBlock.tip}</p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ChevronRight className="w-3.5 h-3.5 text-primary" />
                    Bloque {ORDER.indexOf(ORDER.find(i => APP_EXAMPLE.blocks[i].id === selectedBlock.id) ?? 0) + 1} de {APP_EXAMPLE.blocks.length}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-dashed border-border p-8 text-center sticky top-24"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <p className="font-semibold text-foreground mb-2">Haz clic en un bloque</p>
                <p className="text-sm text-muted-foreground">
                  Selecciona cualquier bloque revelado para ver cómo se construye cada parte del canvas.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Completion card */}
          <AnimatePresence>
            {showComplete && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-5 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">¡Canvas Completo!</p>
                    <p className="text-xs text-muted-foreground">Has construido el Lean Canvas de NoteSync</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/70">
                  Ahora prueba construir el tuyo propio en el simulador de abajo. ⬇️
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
