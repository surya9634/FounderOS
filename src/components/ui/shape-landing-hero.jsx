import { motion } from "framer-motion";
import { Circle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ElegantBackground } from "./ElegantBackground";

export function HeroGeometric({
    badge = "FounderOS",
    title1 = "Execute Your",
    title2 = "Startup Vision",
    onGetStarted
}) {
    const fadeUpVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.25, 0.4, 0.25, 1],
            },
        }),
    };

    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
            <ElegantBackground />
            
            <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-var(--s-4)">
                <motion.div
                    custom={0}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="badge mb-var(--s-12)"
                    style={{ padding: 'var(--s-1) var(--s-3)', gap: 'var(--s-2)' }}
                >
                    <Circle className="h-2 w-2 fill-rose-500/80" />
                    <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: '0.05em' }}>
                        {badge}
                    </span>
                </motion.div>

                <motion.div
                    custom={1}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full"
                >
                    <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', fontWeight: 800, marginBottom: 'var(--s-8)', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
                        <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
                            {title1}
                        </span>
                        <br />
                        <span
                            className={cn(
                                "bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300 "
                            )}
                        >
                            {title2}
                        </span>
                    </h1>
                </motion.div>

                <motion.div
                    custom={2}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-xl mx-auto"
                >
                    <p style={{ fontSize: 'var(--fs-lg)', color: 'var(--text-secondary)', marginBottom: 'var(--s-10)', lineHeight: 1.6, fontWeight: 400, letterSpacing: '-0.01em', padding: '0 var(--s-4)' }}>
                        Test your idea using real data and execute your first-customers strategy today.
                    </p>
                </motion.div>

                <motion.div
                    custom={3}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex justify-center mt-var(--s-4)"
                >
                    <div 
                        onClick={onGetStarted}
                        className="btn btn-white"
                        style={{ height: '56px', padding: '0 var(--s-10)', fontSize: '1.05rem', fontWeight: 700, borderRadius: 'var(--r-full)' }}
                    >
                        Get Started <ArrowRight size={20} />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
