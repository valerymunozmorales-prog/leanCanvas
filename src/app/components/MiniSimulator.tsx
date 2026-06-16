import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lightbulb, Users, Target, Wrench, Radio, DollarSign,
  TrendingDown, BarChart3, Zap, CheckCircle2, Edit3, Sparkles
} from 'lucide-react';

const SIMULATOR_BLOCKS = [
  {
    id: 'problem',
    title: 'Problema',
    icon: Lightbulb,
    color: 'border-blue-200 bg-blue-50/50',
    focusColor: 'focus:ring-blue-300',
    placeholder: 'Ej: Los freelancers pierden tiempo gestionando facturas manualmente y cometen errores frecuentes...',
    hint: '¿Cuáles son los 3 problemas más urgentes de tus clientes?',
  },
  {
    id: 'customers',
    title: 'Segmento de Clientes',
    icon: Users,
    color: 'border-purple-200 bg-purple-50/50',
    focusColor: 'focus:ring-purple-300',
    placeholder: 'Ej: Freelancers de 25-40 años en diseño y desarrollo web, con 3+ clientes simultáneos...',
    hint: '¿Quiénes son exactamente? ¿Dónde están? ¿Cuántos hay?',
  },
  {
    id: 'value-proposition',
    title: 'Propuesta de Valor Única',
    icon: Target,
    color: 'border-teal-200 bg-teal-50/50',
    focusColor: 'focus:ring-teal-300',
    placeholder: 'Ej: "La única herramienta de facturación que entiende el ritmo de trabajo del freelancer"...',
    hint: '¿Por qué elegiría tu solución sobre la competencia?',
  },
  {
    id: 'solution',
    title: 'Solución',
    icon: Wrench,
    color: 'border-green-200 bg-green-50/50',
    focusColor: 'focus:ring-green-300',
    placeholder: 'Ej: App de facturación automática, seguimiento de pagos y generación de reportes en un clic...',
    hint: '¿Cuáles son las 3 funciones clave de tu MVP?',
  },
  {
    id: 'channels',
    title: 'Canales',
    icon: Radio,
    color: 'border-orange-200 bg-orange-50/50',
    focusColor: 'focus:ring-orange-300',
    placeholder: 'Ej: LinkedIn, comunidades de Slack de freelancers, YouTube con tutoriales...',
    hint: '¿Cómo llegarás a tus primeros 100 clientes?',
  },
  {
    id: 'revenue',
    title: 'Fuentes de Ingresos',
    icon: DollarSign,
    color: 'border-emerald-200 bg-emerald-50/50',
    focusColor: 'focus:ring-emerald-300',
    placeholder: 'Ej: Suscripción mensual $9.99/mes, plan anual con 20% de descuento...',
    hint: '¿Cuánto pagarían? ¿Cómo y cuándo?',
  },
  {
    id: 'costs',
    title: 'Estructura de Costos',
    icon: TrendingDown,
    color: 'border-red-200 bg-red-50/50',
    focusColor: 'focus:ring-red-300',
    placeholder: 'Ej: Servidores $200/mes, desarrollador freelance $3,000/mes, marketing $500/mes...',
    hint: '¿Cuáles son tus costos fijos más importantes?',
  },
  {
    id: 'metrics',
    title: 'Métricas Clave',
    icon: BarChart3,
    color: 'border-indigo-200 bg-indigo-50/50',
    focusColor: 'focus:ring-indigo-300',
    placeholder: 'Ej: Facturas creadas/día, tasa de conversión a pago, NPS, churn rate mensual...',
    hint: '¿Qué 3 números demuestran que tu negocio funciona?',
  },
  {
    id: 'advantage',
    title: 'Ventaja Injusta',
    icon: Zap,
    color: 'border-pink-200 bg-pink-50/50',
    focusColor: 'focus:ring-pink-300',
    placeholder: 'Ej: Integración única con el SRI de Ecuador, base de datos de 10,000 plantillas de contratos...',
    hint: '¿Qué tienes que la competencia NO puede copiar fácilmente?',
  },
];

interface MiniSimulatorProps {
  onFirstEdit?: () => void;
}

export function MiniSimulator({ onFirstEdit }: MiniSimulatorProps) {
  const [businessIdea, setBusinessIdea] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [editedOnce, setEditedOnce] = useState(false);
  const [activeBlock, setActiveBlock] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const filledCount = Object.values(answers).filter(v => v.trim().length > 0).length;
  const completionPct = Math.round((filledCount / SIMULATOR_BLOCKS.length) * 100);

  const handleChange = (id: string, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
    if (!editedOnce && value.trim().length > 5) {
      setEditedOnce(true);
      onFirstEdit?.();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
          <Edit3 className="w-4 h-4" />
          <span className="text-sm font-medium">Mini Simulador</span>
        </div>
        <h2 className="text-4xl font-bold mb-4 text-foreground">Construye tu Propio Lean Canvas</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          ¿Tienes una idea de negocio? Practica llenando tu propio Lean Canvas. Los campos tienen sugerencias para guiarte.
        </p>
      </motion.div>

      {/* Business Idea Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto mb-10"
      >
        <div className="bg-card rounded-2xl border border-border shadow-lg p-6">
          <label className="block text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            ¿Cuál es tu idea de negocio?
          </label>
          <input
            type="text"
            value={businessIdea}
            onChange={e => setBusinessIdea(e.target.value)}
            placeholder="Ej: Una app que conecta chefs caseros con personas que quieren comida casera..."
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
          {businessIdea.trim() && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3 text-sm text-primary font-medium flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              ¡Perfecto! Ahora completa los 9 bloques abajo.
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Progress */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">{filledCount} de 9 bloques completados</span>
          <span className="text-sm font-bold text-primary">{completionPct}%</span>
        </div>
        <div className="h-2 bg-border rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            animate={{ width: `${completionPct}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Canvas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SIMULATOR_BLOCKS.map((block, index) => {
          const Icon = block.icon;
          const value = answers[block.id] || '';
          const isFilled = value.trim().length > 0;
          const isActive = activeBlock === block.id;

          return (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl border-2 transition-all overflow-hidden ${
                isActive ? `${block.color} shadow-lg` : isFilled ? `${block.color}` : 'border-border bg-card'
              }`}
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isFilled ? 'bg-white/80' : 'bg-muted/50'}`}>
                      <Icon className={`w-4 h-4 ${isFilled ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <span className="font-semibold text-sm text-foreground">{block.title}</span>
                  </div>
                  {isFilled && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10 }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </motion.div>
                  )}
                </div>

                <p className="text-xs text-muted-foreground mb-2 italic">{block.hint}</p>

                <textarea
                  value={value}
                  onChange={e => handleChange(block.id, e.target.value)}
                  onFocus={() => setActiveBlock(block.id)}
                  onBlur={() => setActiveBlock(null)}
                  placeholder={block.placeholder}
                  rows={3}
                  className={`w-full px-3 py-2.5 rounded-lg border border-border/70 bg-white/80 text-sm text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 ${block.focusColor} focus:border-transparent resize-none transition-all leading-relaxed`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Canvas Preview Button */}
      <AnimatePresence>
        {filledCount >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all"
            >
              {showPreview ? 'Ocultar Vista Previa' : 'Ver mi Canvas Completo'}
              <Sparkles className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Canvas Preview */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 overflow-hidden"
          >
            <div className="bg-card rounded-2xl border border-border shadow-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">
                    {businessIdea || 'Mi Lean Canvas'}
                  </h3>
                  <p className="text-sm text-muted-foreground">Vista de tu canvas personalizado</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SIMULATOR_BLOCKS.map(block => {
                  const Icon = block.icon;
                  const value = answers[block.id] || '';
                  return (
                    <div key={block.id} className={`p-3 rounded-lg border-2 ${block.color} min-h-[80px]`}>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Icon className="w-3.5 h-3.5 text-primary" />
                        <span className="text-xs font-semibold text-foreground">{block.title}</span>
                      </div>
                      <p className="text-[11px] text-foreground/70 leading-relaxed">
                        {value || <span className="italic text-muted-foreground">Sin completar</span>}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
