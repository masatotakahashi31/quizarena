import {motion } from "motion/react";

export default function MotionRepeat() {
    return (
        <motion.img
            src="src/assets/vite.svg"
            alt="vite.svg"
            animate={{ rotate: 180 }}
            transition={{
                duration: 1,
                repeat: 3,
                repeatType: 'mirror',
            }}
        />
    );
}