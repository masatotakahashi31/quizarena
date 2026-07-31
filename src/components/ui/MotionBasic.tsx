import { motion } from "motion/react";

export default function MotionBasic() {
    return (
        <div>
            <motion.img
                src="src/assets/vite.svg"
                alt="vite.svg"
                initial={{ x: '100vw' }}
                animate={{ x: '0vw' }}
            />
        </div>
    );
}