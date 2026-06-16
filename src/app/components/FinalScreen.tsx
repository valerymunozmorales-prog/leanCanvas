import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

const BLOCKS_CHECKLIST = [
  'Problema',
  'Segmento de Clientes',
  'Propuesta de Valor Única',
  'Solución',
  'Canales',
  'Fuentes de Ingresos',
  'Estructura de Costos',
  'Métricas Clave',
  'Ventaja Injusta',
];

interface FinalScreenProps {
  visible: boolean;
  onRestart: () => void;
}

export function FinalScreen({ visible, onRestart }: FinalScreenProps) {
  useEffect(() => {
    if (visible) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#0D9488', '#F59E0B', '#8B5CF6'],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#0D9488', '#F59E0B', '#8B5CF6'],
        });
        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 40 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
              {/* Hero area */}
              <div className="bg-gradient-to-br from-primary via-primary/80 to-accent p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-white rounded-full"
                      style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
                      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                      transition={{ duration: 2, delay: Math.random() * 2, repeat: Infinity }}
                    />
                  ))}
                </div>

                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: 2 }}
                  className="text-6xl mb-4"
                >
                  🎉
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">¡Felicidades!</h2>
                <p className="text-white/80 leading-relaxed">
                  Has completado el recorrido interactivo sobre Lean Canvas. Ahora conoces cómo utilizar esta herramienta para convertir una idea en un modelo de negocio.
                </p>
              </div>

              {/* Checklist */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-bold text-foreground">Los 9 bloques que dominaste:</h3>
                </div>

                <div className="space-y-2 mb-6">
                  {BLOCKS_CHECKLIST.map((block, i) => (
                    <motion.div
                      key={block}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-3 p-3 bg-primary/5 rounded-xl border border-primary/10"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium text-foreground">{block}</span>
                      <span className="ml-auto text-xs text-muted-foreground">✔ Completado</span>
                    </motion.div>
                  ))}
                </div>

                {/* Badges earned */}
                <div className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20 mb-5">
                  <p className="text-sm font-semibold text-foreground mb-2">🏅 Insignias obtenidas:</p>
                  <div className="flex flex-wrap gap-2">
                    {['🏅 Explorador Lean', '🏅 Constructor de Ideas', '🏅 Experto en Canvas'].map(b => (
                      <span key={b} className="text-sm font-medium text-foreground bg-white/70 px-3 py-1 rounded-full border border-border">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onRestart}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                  Volver a Explorar
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
