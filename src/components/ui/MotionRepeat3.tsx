import { motion } from "motion/react";

export default function MotionBasic() {
    return (
        <div>
            <motion.img
                src="src/assets/vite.svg"
                alt="vite.svg"
                initial={{ x: '0vw', y: '90vh' }}
                animate={{ x: '10vw',y: 0 }}
                transition={{ 
                    default: {
                        duration: 1,
                        ease: 'easeInOut',
                    },
                    x: {
                        type: 'spring',
                        damping: 0.5,
                        mass: 1.5,
                        stiffness: 10,
                    },
                    y: {
                        type: 'spring',
                        damping: 0.5,
                        mass: 1.5,
                        stiffness: 10,
                    }
                }}
            />
        </div>
    );
}