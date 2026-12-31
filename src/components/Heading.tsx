import { motion } from "motion/react";

/** Section heading that rises out of its own baseline. The h2 is observed, since the clipped span never counts as visible. */
export function Heading({ children }: { children: string }) {
  return (
    <motion.h2 className="heading" initial="down" whileInView="up" viewport={{ once: true, amount: 0.2 }}>
      <motion.span variants={{ down: { y: "115%" }, up: { y: 0 } }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>
        {children}
      </motion.span>
    </motion.h2>
  );
}
