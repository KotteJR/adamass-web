import { PlayWhenVisible } from "@legacy/components/motion/PlayWhenVisible";
import { cn } from "@legacy/lib/utils";
import { ModernisationArt } from "./art/ModernisationArt";
import styles from "./figures.module.css";

/** Modernisation: pipe sections swapped one at a time while the flow keeps moving. Animates only near the viewport. */
export function ModernisationFigure({ className, label }: { className?: string; label?: string }) {
  return (
    <PlayWhenVisible className={cn(styles.figure, styles.modernisation, className)}>
      <ModernisationArt label={label} />
    </PlayWhenVisible>
  );
}
