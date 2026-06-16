import { useState, useCallback, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Lightbulb,
  Users,
  Target,
  Wrench,
  Radio,
  DollarSign,
  TrendingDown,
  BarChart3,
  Zap,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  BookOpen,
  Clock,
  Shield,
  TrendingUp,
  XCircle,
  ThumbsUp,
  ThumbsDown,
  History,
  Award
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';

import { WelcomeModal } from './components/WelcomeModal';
import { TourProgressBar, TOUR_STEPS } from './components/TourProgressBar';
import { InteractiveCanvasBuilder } from './components/InteractiveCanvasBuilder';
import { MiniSimulator } from './components/MiniSimulator';
import { Quiz } from './components/Quiz';
import { BadgeNotification, BadgesDisplay, ALL_BADGES, type Badge } from './components/BadgesSystem';
import { FinalScreen } from './components/FinalScreen';

interface LeanCanvasBlock {
  id: string;
  title: string;
  icon: React.ElementType;
  definition: string;
  objective: string;
  questions: string[];
  example: string;
  tip: string;
  color: string;
}

const leanCanvasBlocks: LeanCanvasBlock[] = [
  {
    id: 'problem',
    title: 'Problema',
    icon: Lightbulb,
    definition: 'Los principales problemas o necesidades que enfrentan tus clientes potenciales.',
    objective: 'Identificar los 3 problemas más importantes que tu producto resolverá.',
    questions: [
      '¿Cuáles son los 3 principales problemas de tus clientes?',
      '¿Cómo resuelven actualmente estos problemas?',
      '¿Qué tan urgente es resolver estos problemas?'
    ],
    example: 'Estudiantes tienen dificultad para organizar sus apuntes de clase, pierden tiempo buscando información, no pueden colaborar fácilmente.',
    tip: 'Sal a validar el problema con al menos 10 entrevistas a clientes antes de asumir que existe.',
    color: 'bg-blue-50 hover:bg-blue-100 border-blue-200'
  },
  {
    id: 'customers',
    title: 'Segmento de Clientes',
    icon: Users,
    definition: 'Los grupos específicos de personas o empresas que experimentan el problema.',
    objective: 'Definir claramente quiénes son tus early adopters y clientes ideales.',
    questions: [
      '¿Quiénes son tus clientes ideales?',
      '¿Qué características demográficas tienen?',
      '¿Dónde los puedes encontrar?'
    ],
    example: 'Estudiantes universitarios de 18-25 años, especialmente de carreras STEM, que usan dispositivos móviles activamente.',
    tip: 'Cuanto más específico seas con tu segmento inicial, más fácil será llegar a ellos y convertirlos.',
    color: 'bg-purple-50 hover:bg-purple-100 border-purple-200'
  },
  {
    id: 'value-proposition',
    title: 'Propuesta de Valor Única',
    icon: Target,
    definition: 'El mensaje claro que explica por qué tu producto es diferente y vale la pena comprarlo.',
    objective: 'Crear un mensaje único y convincente que te diferencie de la competencia.',
    questions: [
      '¿Por qué tu solución es diferente?',
      '¿Qué promesa haces a tus clientes?',
      '¿Por qué deberían elegirte a ti en lugar de la competencia?'
    ],
    example: 'La forma más rápida de convertir apuntes desordenados en conocimiento organizado y compartible.',
    tip: 'Tu UVP debe poder leerse en 10 segundos y resonar inmediatamente con tu cliente ideal.',
    color: 'bg-teal-50 hover:bg-teal-100 border-teal-200'
  },
  {
    id: 'solution',
    title: 'Solución',
    icon: Wrench,
    definition: 'Las características principales de tu producto que resuelven los problemas identificados.',
    objective: 'Listar las 3 características clave de tu MVP (Producto Mínimo Viable).',
    questions: [
      '¿Cuáles son las características principales de tu producto?',
      '¿Cómo resuelve cada característica un problema específico?',
      '¿Cuál es la versión más simple que puedes construir?'
    ],
    example: 'App móvil con OCR para digitalizar apuntes, organización automática por temas, función de compartir con compañeros.',
    tip: 'No construyas la solución antes de validar el problema. Primero confirma que el problema es real.',
    color: 'bg-green-50 hover:bg-green-100 border-green-200'
  },
  {
    id: 'channels',
    title: 'Canales',
    icon: Radio,
    definition: 'Las vías a través de las cuales llegarás a tus clientes y entregarás tu propuesta de valor.',
    objective: 'Identificar los canales más efectivos para adquirir, retener y hacer crecer tu base de clientes.',
    questions: [
      '¿Cómo llegarás a tus clientes?',
      '¿Qué canales prefieren tus clientes?',
      '¿Cuáles son los más rentables?'
    ],
    example: 'Redes sociales (Instagram, TikTok), grupos universitarios, embajadores de marca en campus, app stores.',
    tip: 'Prueba 2-3 canales simultáneamente y dobla la apuesta en el que tenga mejor CAC (Costo de Adquisición de Cliente).',
    color: 'bg-orange-50 hover:bg-orange-100 border-orange-200'
  },
  {
    id: 'revenue',
    title: 'Fuentes de Ingresos',
    icon: DollarSign,
    definition: 'Cómo generarás dinero con tu producto o servicio.',
    objective: 'Definir tu modelo de monetización y estrategia de precios.',
    questions: [
      '¿Por qué pagarán tus clientes?',
      '¿Cuánto están dispuestos a pagar?',
      '¿Cómo y cuándo pagarán?'
    ],
    example: 'Freemium: versión gratuita básica, suscripción premium $4.99/mes con funciones avanzadas y almacenamiento ilimitado.',
    tip: 'Pregunta a tus usuarios cuánto pagarían, pero no te fíes solo de lo que dicen. Prueba con precios reales.',
    color: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200'
  },
  {
    id: 'costs',
    title: 'Estructura de Costos',
    icon: TrendingDown,
    definition: 'Los costos más importantes para operar tu modelo de negocio.',
    objective: 'Identificar y priorizar los costos fijos y variables principales.',
    questions: [
      '¿Cuáles son tus costos más importantes?',
      '¿Cuáles son fijos y cuáles variables?',
      '¿Qué recursos clave son más costosos?'
    ],
    example: 'Desarrollo de app (inicial), servidores y almacenamiento cloud, marketing digital, salarios del equipo.',
    tip: 'Calcula tu punto de equilibrio: ¿cuántos clientes necesitas para cubrir tus costos mensuales?',
    color: 'bg-red-50 hover:bg-red-100 border-red-200'
  },
  {
    id: 'metrics',
    title: 'Métricas Clave',
    icon: BarChart3,
    definition: 'Las métricas que usarás para medir el éxito y progreso de tu negocio.',
    objective: 'Definir indicadores específicos, medibles y accionables.',
    questions: [
      '¿Qué números clave muestran que tu negocio está funcionando?',
      '¿Cómo medirás el progreso?',
      '¿Qué actividades impactan estas métricas?'
    ],
    example: 'Usuarios activos diarios (DAU), tasa de conversión a premium (5%), tiempo promedio en app, NPS (Net Promoter Score).',
    tip: 'Elige máximo 3-5 métricas. Más métricas llevan a parálisis. Enfócate en las que más impactan el negocio.',
    color: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200'
  },
  {
    id: 'advantage',
    title: 'Ventaja Injusta',
    icon: Zap,
    definition: 'Algo que no puede ser fácilmente copiado o comprado por la competencia.',
    objective: 'Identificar tu verdadera ventaja competitiva sostenible.',
    questions: [
      '¿Qué tienes que otros no pueden copiar fácilmente?',
      '¿Cuál es tu ventaja defendible?',
      '¿Qué te hace único a largo plazo?'
    ],
    example: 'Algoritmo de IA propietario para reconocimiento de ecuaciones matemáticas con 95% de precisión.',
    tip: 'Si no tienes una ventaja injusta hoy, está bien. Enfócate en construirla con datos, comunidad y reputación.',
    color: 'bg-pink-50 hover:bg-pink-100 border-pink-200'
  }
];

export default function App() {
  const [selectedBlock, setSelectedBlock] = useState<LeanCanvasBlock | null>(null);
  const [activeExample, setActiveExample] = useState<string>('problem');

  // Tour state
  const [showWelcome, setShowWelcome] = useState(true);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  // Badges state
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);
  const [pendingBadge, setPendingBadge] = useState<Badge | null>(null);
  const [blockClickedOnce, setBlockClickedOnce] = useState(false);

  // Final screen
  const [showFinalScreen, setShowFinalScreen] = useState(false);

  const unlockBadge = useCallback((id: string) => {
    setUnlockedBadges(prev => {
      if (prev.includes(id)) return prev;
      const badge = ALL_BADGES.find(b => b.id === id);
      if (badge) setPendingBadge(badge);
      return [...prev, id];
    });
  }, []);

  const scrollToSection = (sectionId: string | null) => {
    if (!sectionId) return;
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = tourActive ? 80 : 0;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleStartTour = () => {
    setShowWelcome(false);
    setTourActive(true);
    setTourStep(0);
    setTimeout(() => scrollToSection('hero-section'), 300);
  };

  const handleTourNext = () => {
    const nextStep = tourStep + 1;
    if (nextStep >= TOUR_STEPS.length) {
      setShowFinalScreen(true);
      return;
    }
    setTourStep(nextStep);
    scrollToSection(TOUR_STEPS[nextStep].sectionId);
    if (nextStep === TOUR_STEPS.length - 1) {
      setShowFinalScreen(true);
    }
  };

  const handleTourPrev = () => {
    const prevStep = Math.max(0, tourStep - 1);
    setTourStep(prevStep);
    scrollToSection(TOUR_STEPS[prevStep].sectionId);
  };

  const handleTourClose = () => {
    setTourActive(false);
  };

  const handleBlockClick = (block: LeanCanvasBlock) => {
    setSelectedBlock(block);
    if (!blockClickedOnce) {
      setBlockClickedOnce(true);
      unlockBadge('explorer');
    }
  };

  const handleQuizComplete = (score: number) => {
    if (score >= 3) {
      unlockBadge('expert');
    }
  };

  const handleSimulatorFirstEdit = () => {
    unlockBadge('builder');
  };

  const handleRestart = () => {
    setShowFinalScreen(false);
    setTourActive(false);
    setTourStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setShowWelcome(true), 600);
  };

  // Advance tour step when reaching final step on "Siguiente"
  useEffect(() => {
    if (tourStep === TOUR_STEPS.length - 1) {
      setShowFinalScreen(true);
    }
  }, [tourStep]);

  return (
    <div className="min-h-screen bg-background">
      {/* Global overlays */}
      <WelcomeModal
        visible={showWelcome}
        onStart={handleStartTour}
        onDismiss={() => setShowWelcome(false)}
      />

      <TourProgressBar
        tourActive={tourActive}
        currentStep={tourStep}
        onNext={handleTourNext}
        onPrev={handleTourPrev}
        onClose={handleTourClose}
      />

      <BadgeNotification
        badge={pendingBadge}
        onClose={() => setPendingBadge(null)}
      />

      <FinalScreen
        visible={showFinalScreen}
        onRestart={handleRestart}
      />

      {/* Badges bar (visible when badges earned) */}
      {unlockedBadges.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`fixed left-0 right-0 z-[80] bg-card/90 backdrop-blur-md border-b border-border px-4 py-2 flex items-center gap-4 ${tourActive ? 'top-[72px]' : 'top-0'}`}
        >
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex-shrink-0">Mis logros:</span>
          <BadgesDisplay unlockedIds={unlockedBadges} />
        </motion.div>
      )}

      {/* Spacer for fixed bars */}
      <div className={`${tourActive ? 'h-[72px]' : ''} ${unlockedBadges.length > 0 ? (tourActive ? 'h-[110px]' : 'h-10') : ''}`} />

      {/* ═══════════════════════════════════════════ */}
      {/* HERO SECTION */}
      {/* ═══════════════════════════════════════════ */}
      <section id="hero-section" className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Metodología de Emprendimiento</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
              Lean Canvas: Convierte una Idea en un Modelo de Negocio
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Una herramienta práctica de una página para diseñar, validar y comunicar tu idea de negocio
              de forma rápida y efectiva. Ideal para startups y proyectos innovadores.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('que-es')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Aprender Lean Canvas
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowWelcome(false);
                  handleStartTour();
                }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-card text-foreground rounded-lg font-medium border-2 border-border hover:border-primary transition-all"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                Iniciar Recorrido Guiado
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 max-w-5xl mx-auto"
          >
            <div className="relative bg-card rounded-2xl shadow-2xl p-8 border border-border">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent rounded-full blur-3xl opacity-20" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20" />
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop&auto=format"
                alt="Equipo trabajando en estrategia de negocio"
                className="w-full h-64 object-cover rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* ¿QUÉ ES LEAN CANVAS? */}
      {/* ═══════════════════════════════════════════ */}
      <section id="que-es" className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">¿Qué es Lean Canvas?</h2>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                Lean Canvas es una herramienta de planificación estratégica adaptada del Business Model Canvas,
                diseñada específicamente para startups y emprendedores por <strong>Ash Maurya</strong>.
              </p>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                A diferencia de planes de negocio tradicionales que toman semanas en completarse,
                Lean Canvas te permite capturar tu modelo de negocio en una sola página en menos de 20 minutos.
              </p>
              <div className="flex items-start gap-4 p-4 bg-accent/10 rounded-lg border border-accent/20">
                <BookOpen className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Origen</h3>
                  <p className="text-sm text-foreground/70">
                    Creado en 2010 como adaptación del Business Model Canvas de Alexander Osterwalder,
                    enfocado en las necesidades únicas de las startups.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-card rounded-xl shadow-xl p-8 border border-border">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Rápido</h4>
                      <p className="text-sm text-muted-foreground">Complétalo en 20 minutos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Target className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Enfocado</h4>
                      <p className="text-sm text-muted-foreground">Solo lo esencial en una página</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Validable</h4>
                      <p className="text-sm text-muted-foreground">Diseñado para iterar y probar</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* VIDEO TUTORIAL */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-br from-accent/5 via-background to-primary/5 border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              <span className="text-sm font-medium">Tutorial en Video</span>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-foreground">Aprende Lean Canvas en 10 Minutos</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mira este video explicativo para entender cómo aplicar Lean Canvas a tu proyecto
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="relative bg-card rounded-2xl shadow-2xl overflow-hidden border border-border">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/7o8uYdUaFR4"
                  title="Lean Canvas Tutorial"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Conceptos Básicos</h3>
                <p className="text-sm text-muted-foreground">Comprende los fundamentos del Lean Canvas y su importancia</p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Wrench className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Ejemplos Prácticos</h3>
                <p className="text-sm text-muted-foreground">Observa casos reales de implementación paso a paso</p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Tips de Expertos</h3>
                <p className="text-sm text-muted-foreground">Aprende técnicas avanzadas para maximizar resultados</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* HISTORIA DEL LEAN CANVAS */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <History className="w-4 h-4" />
              <span className="text-sm font-medium">Contexto Histórico</span>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-foreground">Historia del Lean Canvas</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Un recorrido por la evolución de esta metodología que ha transformado el emprendimiento moderno
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />
              <div className="space-y-12">
                {[
                  {
                    year: '2004',
                    color: 'bg-primary text-primary-foreground',
                    icon: <Award className="w-5 h-5 text-primary" />,
                    title: 'Nace el Business Model Canvas',
                    body: 'Alexander Osterwalder publica su tesis doctoral introduciendo el Business Model Canvas, una herramienta visual para diseñar y analizar modelos de negocio.',
                    note: null,
                  },
                  {
                    year: '2010',
                    color: 'bg-accent text-accent-foreground',
                    icon: <Sparkles className="w-5 h-5 text-accent" />,
                    title: 'Ash Maurya crea el Lean Canvas',
                    body: 'Ash Maurya, emprendedor y autor, adapta el Business Model Canvas específicamente para startups y proyectos de innovación.',
                    note: 'Cambios clave: Reemplazó "Socios Clave", "Actividades Clave" y "Recursos Clave" por "Problema", "Solución", "Métricas Clave" y "Ventaja Injusta".',
                  },
                  {
                    year: '2012',
                    color: 'bg-teal-600 text-white',
                    icon: <BookOpen className="w-5 h-5 text-teal-600" />,
                    title: 'Publicación de "Running Lean"',
                    body: 'Ash Maurya publica su libro "Running Lean: Iterate from Plan A to a Plan That Works", donde detalla la metodología completa.',
                    note: null,
                  },
                  {
                    year: null,
                    color: 'bg-gradient-to-br from-primary to-accent text-white',
                    icon: <Target className="w-5 h-5 text-primary" />,
                    title: 'Adopción Global',
                    body: 'Hoy en día, el Lean Canvas es utilizado por miles de startups, aceleradoras, universidades y programas de emprendimiento en todo el mundo.',
                    note: null,
                    stats: [{ label: 'Canvas creados', value: '500K+', color: 'text-primary' }, { label: 'Países', value: '150+', color: 'text-accent' }],
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-24"
                  >
                    <div className={`absolute left-0 w-16 h-16 rounded-full ${item.color} flex items-center justify-center font-bold text-lg shadow-lg`}>
                      {item.year ? item.year : <TrendingUp className="w-7 h-7" />}
                    </div>
                    <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
                        {item.icon}
                        {item.title}
                      </h3>
                      <p className="text-foreground/80 leading-relaxed mb-3">{item.body}</p>
                      {item.note && (
                        <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                          <p className="text-sm text-foreground/70"><strong className="text-primary">Cambios clave:</strong> {item.note}</p>
                        </div>
                      )}
                      {item.stats && (
                        <div className="grid grid-cols-2 gap-4 mt-3">
                          {item.stats.map(s => (
                            <div key={s.label} className="text-center p-3 bg-primary/5 rounded-lg">
                              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                              <p className="text-xs text-muted-foreground">{s.label}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* VENTAJAS */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <ThumbsUp className="w-4 h-4" />
              <span className="text-sm font-medium">Beneficios</span>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-foreground">Ventajas del Lean Canvas</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Descubre por qué millones de emprendedores eligen esta metodología
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Clock, title: 'Velocidad de Creación', description: 'Completa tu modelo de negocio en 20-30 minutos en lugar de semanas escribiendo un plan de negocios tradicional de 40+ páginas.', benefit: 'Ahorra hasta 95% del tiempo de planificación' },
              { icon: Target, title: 'Enfoque en lo Esencial', description: 'Elimina la información innecesaria y te obliga a concentrarte en los aspectos más críticos de tu negocio.', benefit: 'Mayor claridad estratégica' },
              { icon: Users, title: 'Fácil Comunicación', description: 'Presenta tu idea completa en una sola página, ideal para pitch con inversores, reuniones de equipo y presentaciones.', benefit: 'Comunicación 10x más efectiva' },
              { icon: Zap, title: 'Iteración Rápida', description: 'Diseñado para ser modificado constantemente. Imprime, ajusta, valida y pivotea según aprendes del mercado.', benefit: 'Adaptación ágil al cambio' },
              { icon: BarChart3, title: 'Orientado a Métricas', description: 'Incluye un bloque dedicado a métricas clave, obligándote a pensar en cómo medirás el éxito desde el día uno.', benefit: 'Decisiones basadas en datos' },
              { icon: Shield, title: 'Validación Temprana', description: 'Te ayuda a identificar y probar tus suposiciones más riesgosas antes de invertir tiempo y dinero en desarrollo.', benefit: 'Reduce el riesgo de fracaso' },
              { icon: DollarSign, title: 'Bajo Costo', description: 'Es una herramienta gratuita que no requiere software especializado. Solo necesitas papel, lápiz y pensamiento estratégico.', benefit: 'Accesible para todos' },
              { icon: BookOpen, title: 'Fácil de Aprender', description: 'La curva de aprendizaje es mínima. Con 30 minutos de estudio puedes dominar los conceptos básicos y empezar a aplicarlos.', benefit: 'No requiere experiencia previa' },
              { icon: Sparkles, title: 'Framework Probado', description: 'Utilizado por miles de startups exitosas, respaldado por metodologías Lean Startup y Customer Development.', benefit: 'Validado por la industria' },
            ].map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <motion.div
                  key={advantage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-all group cursor-default"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{advantage.title}</h3>
                  <p className="text-foreground/70 mb-3 text-sm leading-relaxed">{advantage.description}</p>
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs font-medium text-primary flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {advantage.benefit}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* DESVENTAJAS */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive mb-6">
              <ThumbsDown className="w-4 h-4" />
              <span className="text-sm font-medium">Consideraciones</span>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-foreground">Limitaciones del Lean Canvas</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Como toda herramienta, tiene sus limitaciones. Conocerlas te ayudará a usarlo de manera más efectiva
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto space-y-6">
            {[
              { limitation: 'Simplicidad Excesiva para Negocios Complejos', description: 'Para empresas establecidas o modelos de negocio muy complejos, una página puede resultar insuficiente.', mitigation: 'Usa múltiples canvas para diferentes segmentos o aspectos del negocio.', severity: 'media' },
              { limitation: 'No Reemplaza la Ejecución', description: 'El Lean Canvas es un plan, no un producto. Muchos emprendedores caen en "parálisis por análisis" perfeccionando el canvas sin validar.', mitigation: 'Usa la regla 80/20: dedica 20% al canvas y 80% a hablar con clientes reales.', severity: 'alta' },
              { limitation: 'Falta de Detalles Operativos', description: 'No incluye estructura organizacional, procesos operativos, plan de implementación técnica o cronogramas.', mitigation: 'Complementa con roadmaps de producto y planes operativos cuando sea necesario escalar.', severity: 'media' },
              { limitation: 'Puede Ignorar el Análisis Competitivo', description: 'No hay un bloque dedicado específicamente al análisis de la competencia.', mitigation: 'Realiza un análisis competitivo separado y refleja tus diferenciadores en la UVP y Ventaja Injusta.', severity: 'media' },
              { limitation: 'No Incluye Proyecciones Financieras', description: 'Aunque menciona costos e ingresos, no profundiza en modelos financieros o flujo de caja.', mitigation: 'Desarrolla un modelo financiero complementario una vez que hayas validado los supuestos clave.', severity: 'alta' },
              { limitation: 'Requiere Actualización Constante', description: 'Un canvas desactualizado es peligroso. Si no lo actualizas, puede guiar mal tu negocio.', mitigation: 'Establece revisiones semanales y márcalo con fecha de última actualización.', severity: 'alta' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-xl border-l-4 border-destructive shadow-sm overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${item.severity === 'alta' ? 'bg-red-100' : 'bg-orange-100'}`}>
                      <XCircle className={`w-5 h-5 ${item.severity === 'alta' ? 'text-red-600' : 'text-orange-600'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg text-foreground">{item.limitation}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${item.severity === 'alta' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                          {item.severity === 'alta' ? 'Crítico' : 'Moderado'}
                        </span>
                      </div>
                      <p className="text-foreground/70 mb-4">{item.description}</p>
                      <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                        <p className="text-sm font-medium text-primary mb-1 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4" />
                          Cómo mitigarlo:
                        </p>
                        <p className="text-sm text-foreground/80">{item.mitigation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* LOS 9 BLOQUES — INTERACTIVE */}
      {/* ═══════════════════════════════════════════ */}
      <section id="bloques-section" className="py-24 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Los 9 Bloques del Lean Canvas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Haz clic en cada bloque para explorar su definición, objetivo, preguntas guía y consejos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leanCanvasBlocks.map((block, index) => {
              const Icon = block.icon;
              return (
                <motion.button
                  key={block.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.03, y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleBlockClick(block)}
                  className={`p-6 rounded-xl border-2 ${block.color} transition-all text-left shadow-sm`}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.4 }}
                      className="w-12 h-12 rounded-lg bg-white/80 flex items-center justify-center flex-shrink-0 shadow-sm"
                    >
                      <Icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{block.title}</h3>
                      <p className="text-sm text-foreground/70 line-clamp-2">{block.definition}</p>
                    </div>
                  </div>
                  <div className="mt-3 text-xs text-primary/70 font-medium flex items-center gap-1">
                    <span>Ver detalles</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Block Detail Modal */}
      <Dialog.Root open={!!selectedBlock} onOpenChange={(open) => !open && setSelectedBlock(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto z-50 border border-border">
            {selectedBlock && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-xl ${selectedBlock.color} flex items-center justify-center shadow-lg`}>
                    {<selectedBlock.icon className="w-8 h-8 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <Dialog.Title className="text-3xl font-bold text-foreground mb-2">
                      {selectedBlock.title}
                    </Dialog.Title>
                    <p className="text-muted-foreground">{selectedBlock.definition}</p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      Objetivo
                    </h4>
                    <p className="text-foreground/80">{selectedBlock.objective}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-accent" />
                      Preguntas Guía
                    </h4>
                    <ul className="space-y-2">
                      {selectedBlock.questions.map((question, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-foreground/80">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{question}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-accent" />
                      Ejemplo Práctico
                    </h4>
                    <p className="text-foreground/80 italic">"{selectedBlock.example}"</p>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-green-600" />
                      Consejo Útil
                    </h4>
                    <p className="text-foreground/80 text-sm">{selectedBlock.tip}</p>
                  </div>
                </div>

                <Dialog.Close className="mt-6 w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Cerrar
                </Dialog.Close>
              </motion.div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* ═══════════════════════════════════════════ */}
      {/* CÓMO CONSTRUIR */}
      {/* ═══════════════════════════════════════════ */}
      <section id="paso-a-paso-section" className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">¿Cómo se construye un Lean Canvas?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sigue estos pasos en el orden recomendado para obtener mejores resultados
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { step: 1, title: 'Identifica el Problema', description: 'Comienza por los 3 problemas principales que quieres resolver' },
              { step: 2, title: 'Define tu Segmento de Clientes', description: 'Especifica quiénes tienen estos problemas' },
              { step: 3, title: 'Crea tu Propuesta de Valor Única', description: 'Articula por qué tu solución es diferente y mejor' },
              { step: 4, title: 'Diseña tu Solución', description: 'Define las características clave de tu MVP' },
              { step: 5, title: 'Establece tus Canales', description: 'Determina cómo llegarás a tus clientes' },
              { step: 6, title: 'Define Fuentes de Ingresos', description: 'Decide cómo monetizarás tu producto' },
              { step: 7, title: 'Calcula la Estructura de Costos', description: 'Identifica tus costos principales' },
              { step: 8, title: 'Selecciona Métricas Clave', description: 'Elige los indicadores que medirán tu éxito' },
              { step: 9, title: 'Identifica tu Ventaja Injusta', description: 'Encuentra qué te hace único e inimitable' }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 4 }}
                className="flex gap-6 items-start p-6 bg-card rounded-xl border border-border hover:shadow-lg hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-md">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-foreground mb-1">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-primary mt-3 flex-shrink-0 opacity-60" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* EJEMPLO COMPLETO */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Ejemplo Completo</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Lean Canvas para una aplicación de organización de apuntes estudiantiles
            </p>
          </div>

          <div className="bg-card rounded-2xl shadow-2xl p-8 border border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {leanCanvasBlocks.map((block) => {
                const Icon = block.icon;
                return (
                  <motion.div
                    key={block.id}
                    whileHover={{ scale: 1.01, y: -2 }}
                    className={`p-4 rounded-lg border-2 ${block.color} min-h-[140px] cursor-default transition-all`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-primary" />
                      <h4 className="font-semibold text-sm text-foreground">{block.title}</h4>
                    </div>
                    <p className="text-xs text-foreground/70 font-mono">{block.example}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* CASO PRÁCTICO INTERACTIVO */}
      {/* ═══════════════════════════════════════════ */}
      <section id="practica-section" className="py-24 border-b border-border">
        <InteractiveCanvasBuilder onComplete={() => unlockBadge('explorer')} />
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* BENEFICIOS */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Beneficios del Lean Canvas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Por qué esta herramienta es esencial para emprendedores
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: 'Ahorra Tiempo', description: 'Crea un plan de negocio en 20 minutos en lugar de semanas' },
              { icon: Target, title: 'Enfoque Claro', description: 'Mantén tu atención en lo que realmente importa para tu startup' },
              { icon: Users, title: 'Fácil de Compartir', description: 'Comunica tu idea de negocio de forma clara y concisa a inversores y equipo' },
              { icon: BarChart3, title: 'Iteración Rápida', description: 'Modifica y actualiza tu modelo según aprendes del mercado' },
              { icon: Shield, title: 'Reduce Riesgos', description: 'Identifica y valida suposiciones antes de invertir recursos' },
              { icon: Zap, title: 'Acción Inmediata', description: 'Pasa de la planificación a la ejecución más rápidamente' }
            ].map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-foreground/70">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* ERRORES COMUNES */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Errores Comunes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Evita estos tropiezos frecuentes al crear tu Lean Canvas
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { error: 'Ser demasiado vago', tip: 'Sé específico y concreto. En lugar de "personas que necesitan apps", escribe "estudiantes universitarios de 18-25 años".' },
              { error: 'Llenar todo en una sola sesión', tip: 'Tómate tiempo para validar cada bloque. El Lean Canvas es un documento vivo que debe evolucionar.' },
              { error: 'Enfocarse en la solución primero', tip: 'Comienza siempre por el problema. Una gran solución para un problema inexistente no tiene valor.' },
              { error: 'No validar suposiciones', tip: 'Cada bloque contiene hipótesis. Sal y habla con clientes potenciales para validarlas.' },
              { error: 'Confundir ventaja injusta con ventajas normales', tip: 'Tu ventaja injusta debe ser algo que no puede ser fácilmente copiado o comprado.' },
              { error: 'Olvidar actualizar el canvas', tip: 'Revisa y actualiza tu Lean Canvas regularmente según aprendes y pivoteas.' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-card rounded-xl border-l-4 border-destructive shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{item.error}</h3>
                    <p className="text-sm text-foreground/70">
                      <span className="font-medium text-primary">Consejo:</span> {item.tip}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* EXPLORADOR INTERACTIVO */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Explorador Interactivo</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Selecciona un bloque y visualiza ejemplos relacionados
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="space-y-3">
              <h3 className="font-semibold text-lg text-foreground mb-4">Selecciona un bloque:</h3>
              {leanCanvasBlocks.map((block) => {
                const Icon = block.icon;
                return (
                  <motion.button
                    key={block.id}
                    onClick={() => setActiveExample(block.id)}
                    whileHover={{ x: 4 }}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left flex items-center gap-3 ${
                      activeExample === block.id
                        ? 'border-primary bg-primary/5 shadow-md'
                        : 'border-border bg-card hover:border-primary/50'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${activeExample === block.id ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className={`font-medium ${activeExample === block.id ? 'text-primary' : 'text-foreground'}`}>
                      {block.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 border border-border">
              {(() => {
                const active = leanCanvasBlocks.find(b => b.id === activeExample);
                if (!active) return null;
                const Icon = active.icon;
                return (
                  <motion.div
                    key={activeExample}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`w-12 h-12 rounded-lg ${active.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">{active.title}</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-card rounded-lg border border-border">
                        <p className="text-sm font-semibold text-muted-foreground mb-2">DEFINICIÓN</p>
                        <p className="text-foreground">{active.definition}</p>
                      </div>
                      <div className="p-4 bg-card rounded-lg border border-border">
                        <p className="text-sm font-semibold text-muted-foreground mb-2">EJEMPLO</p>
                        <p className="text-foreground italic">"{active.example}"</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-sm font-semibold text-green-700 mb-2">💡 CONSEJO</p>
                        <p className="text-foreground/80 text-sm">{active.tip}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* MINI SIMULADOR */}
      {/* ═══════════════════════════════════════════ */}
      <section id="simulador-section" className="py-24 bg-gradient-to-br from-accent/5 to-background border-b border-border">
        <MiniSimulator onFirstEdit={handleSimulatorFirstEdit} />
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* QUIZ */}
      {/* ═══════════════════════════════════════════ */}
      <section id="quiz-section" className="py-24 bg-muted/30 border-b border-border">
        <Quiz onComplete={handleQuizComplete} />
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* CONCLUSIÓN */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Sparkles className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-4xl font-bold mb-6 text-foreground">¡Empieza tu Viaje Emprendedor!</h2>
            <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
              El Lean Canvas no es solo un documento, es una herramienta de pensamiento que te ayuda a
              estructurar tus ideas, identificar riesgos y comunicar tu visión de manera efectiva.
            </p>
            <p className="text-lg text-foreground/70 mb-8">
              Recuerda: la clave del éxito no es tener el canvas perfecto desde el inicio,
              sino estar dispuesto a iterarlo basándote en el feedback real del mercado.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Volver al inicio
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowFinalScreen(false);
                  setTourActive(false);
                  setTourStep(0);
                  setTimeout(() => setShowWelcome(true), 300);
                }}
                className="px-8 py-4 bg-card text-foreground rounded-lg font-medium border-2 border-border hover:border-primary transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                Reiniciar Recorrido
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            Creado con fines educativos • Lean Canvas es una metodología de Ash Maurya
          </p>
        </div>
      </footer>
    </div>
  );
}
