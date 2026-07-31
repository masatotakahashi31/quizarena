import {motion } from "motion/react";

export default function MotionRepeat() {
    return (
        <motion.img
            src="src/assets/vite.svg"
            alt="vite.svg"
            animate={{ rotate: 360 }}
            transition={{
                duration: 2.5,
                repeat: 5,
                repeatType: 'reverse',
                ease: 'easeOut'
            }}
        />
    );
}