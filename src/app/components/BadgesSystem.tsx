import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export interface Badge {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

export const ALL_BADGES: Badge[] = [
  {
    id: 'explorer',
    emoji: '🏅',
    title: 'Explorador Lean',
    description: 'Exploraste los 9 bloques del Lean Canvas',
  },
  {
    id: 'builder',
    emoji: '🏅',
    title: 'Constructor de Ideas',
    description: 'Empezaste a construir tu propio Lean Canvas',
  },
  {
    id: 'expert',
    emoji: '🏅',
    title: 'Experto en Canvas',
    description: 'Completaste el quiz con éxito',
  },
];

interface BadgeNotificationProps {
  badge: Badge | null;
  onClose: () => void;
}

export function BadgeNotification({ badge, onClose }: BadgeNotificationProps) {
  useEffect(() => {
    if (badge) {
      const t = setTimeout(onClose, 4000);
      return () => clearTimeout(t);
    }
  }, [badge, onClose]);

  return (
    <AnimatePresence>
      {badge && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-[95] max-w-xs"
        >
          <div className="bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-accent h-1.5" />
            <div className="p-4 flex items-center gap-4">
              <motion.div
                animate={{
                  rotate: [0, -10, 10, -10, 10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-3xl flex-shrink-0"
              >
                {badge.emoji}
              </motion.div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-accent uppercase tracking-wide mb-0.5">¡Logro Desbloqueado!</p>
                <p className="font-bold text-foreground">{badge.title}</p>
                <p className="text-xs text-muted-foreground">{badge.description}</p>
              </div>
              <button
                onClick={onClose}
                className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground flex-shrink-0"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface BadgesDisplayProps {
  unlockedIds: string[];
}

export function BadgesDisplay({ unlockedIds }: BadgesDisplayProps) {
  if (unlockedIds.length === 0) return null;

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {ALL_BADGES.map(badge => {
        const unlocked = unlockedIds.includes(badge.id);
        return (
          <motion.div
            key={badge.id}
            title={`${badge.title}: ${badge.description}`}
            animate={unlocked ? { scale: [1, 1.2, 1] } : {}}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium transition-all ${
              unlocked
                ? 'bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30 text-foreground shadow-sm'
                : 'bg-muted/30 border-border text-muted-foreground opacity-50 grayscale'
            }`}
          >
            <span>{badge.emoji}</span>
            <span className="hidden sm:block">{badge.title}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
