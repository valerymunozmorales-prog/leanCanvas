import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, ChevronLeft, X } from 'lucide-react';

export const TOUR_STEPS = [
  { id: 'hero', label: 'Introducción', sectionId: 'hero-section' },
  { id: 'que-es', label: '¿Qué es?', sectionId: 'que-es' },
  { id: 'bloques', label: 'Los 9 Bloques', sectionId: 'bloques-section' },
  { id: 'paso-a-paso', label: 'Paso a Paso', sectionId: 'paso-a-paso-section' },
  { id: 'practica', label: 'Caso Práctico', sectionId: 'practica-section' },
  { id: 'simulador', label: 'Simulador', sectionId: 'simulador-section' },
  { id: 'quiz', label: 'Quiz', sectionId: 'quiz-section' },
  { id: 'final', label: 'Finalizado', sectionId: null },
];

interface TourProgressBarProps {
  tourActive: boolean;
  currentStep: number;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
}

export function TourProgressBar({ tourActive, currentStep, onNext, onPrev, onClose }: TourProgressBarProps) {
  return (
    <AnimatePresence>
      {tourActive && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed top-0 left-0 right-0 z-[90] bg-card/95 backdrop-blur-md border-b border-border shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 py-2.5">
            <div className="flex items-center gap-3">
              {/* Steps */}
              <div className="flex-1 flex items-center gap-1 overflow-x-auto scrollbar-none">
                {TOUR_STEPS.map((step, i) => {
                  const isDone = i < currentStep;
                  const isCurrent = i === currentStep;
                  return (
                    <div key={step.id} className="flex items-center gap-1 flex-shrink-0">
                      <div
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                          isDone
                            ? 'bg-primary/10 text-primary'
                            : isCurrent
                            ? 'bg-primary text-primary-foreground shadow-md'
                            : 'text-muted-foreground'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${isCurrent ? 'bg-white/20' : 'bg-border'}`}>
                            {i + 1}
                          </span>
                        )}
                        <span className="hidden sm:block">{step.label}</span>
                      </div>
                      {i < TOUR_STEPS.length - 1 && (
                        <div className={`w-4 h-px flex-shrink-0 ${i < currentStep ? 'bg-primary' : 'bg-border'}`} />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={onPrev}
                  disabled={currentStep === 0}
                  className="w-7 h-7 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={onNext}
                  disabled={currentStep === TOUR_STEPS.length - 1}
                  className="px-3 h-7 rounded-lg bg-primary text-primary-foreground text-xs font-medium flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
                >
                  {currentStep === TOUR_STEPS.length - 2 ? 'Finalizar' : 'Siguiente'}
                  <ChevronRight className="w-3 h-3" />
                </button>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress line */}
            <div className="mt-1.5 h-0.5 bg-border rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                animate={{ width: `${((currentStep) / (TOUR_STEPS.length - 1)) * 100}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
