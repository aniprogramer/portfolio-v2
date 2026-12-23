import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { CARDS } from "./cards";
import styles from "./ProjectCard.module.css";

/**
 * The floating card for one project. It fills whatever box it is given while keeping its shape,
 * and tilts towards a mouse. Clicking it opens the case study; keyboard users have the
 * "Read the case study" button beside it, so the card itself takes no tab stop.
 */
export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const card = CARDS[project.slug];
  if (!card) return null;

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5));
  };
  const rest = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--x");
    e.currentTarget.style.removeProperty("--y");
  };

  return (
    <div className={styles.slot}>
      <div className={styles.stage} onPointerMove={tilt} onPointerLeave={rest} onClick={onOpen} aria-hidden="true">
        <div className={styles.float}>
          <div className={styles.tilt}>
            <div className={styles.slab} />
            <div className={styles.head}>
              <span>{project.category}</span>
              <span>
                {project.number} · {project.status === "Completed" ? project.year : project.status}
              </span>
            </div>
            <div className={styles.shot}>
              <div className={styles.dots}>
                <i />
                <i />
                <i />
              </div>
              <div className={styles.screen}>
                <Image src={card.image} alt="" fill sizes="(min-width: 1024px) 46vw, 92vw" style={{ filter: `brightness(${card.light ?? 1.14}) saturate(1.06)` }} />
                <span className={styles.sweep} />
              </div>
            </div>
            <p className={styles.hook}>{card.hook}</p>
            <div className={styles.flow}>
              <span>{card.steps[0]}</span>
              <span className={styles.line}>
                <i />
              </span>
              <span>{card.steps[1]}</span>
              <span className={styles.line}>
                <i />
              </span>
              <span>{card.steps[2]}</span>
            </div>
            <span className={styles.arrow}>→</span>
          </div>
        </div>
      </div>
    </div>
  );
}
