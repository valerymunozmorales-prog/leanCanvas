import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, X } from 'lucide-react';

interface WelcomeModalProps {
  visible: boolean;
  onStart: () => void;
  onDismiss: () => void;
}

export function WelcomeModal({ visible, onStart, onDismiss }: WelcomeModalProps) {
  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onDismiss}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 40 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-lg mx-4"
          >
            <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
              {/* Header gradient */}
              <div className="relative bg-gradient-to-br from-primary to-primary/70 p-8 pb-12">
                <button
                  onClick={onDismiss}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4"
                >
                  <Sparkles className="w-9 h-9 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">¡Bienvenido al mundo del Lean Canvas!</h2>
                <p className="text-white/80 leading-relaxed">
                  En pocos minutos descubrirás cómo transformar una idea en un modelo de negocio exitoso.
                </p>
              </div>

              {/* Steps preview */}
              <div className="-mt-6 mx-6 bg-card rounded-2xl border border-border shadow-lg p-5">
                <p className="text-sm font-semibold text-muted-foreground mb-3">EL RECORRIDO INCLUYE</p>
                <div className="grid grid-cols-2 gap-2">
                  {['Los 9 Bloques', 'Caso Práctico', 'Simulador Interactivo', 'Quiz Final'].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary text-xs font-bold">{i + 1}</span>
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onStart}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Comenzar Recorrido
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <button
                  onClick={onDismiss}
                  className="px-5 py-3.5 text-muted-foreground hover:text-foreground border border-border rounded-xl transition-colors text-sm"
                >
                  Explorar solo
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
