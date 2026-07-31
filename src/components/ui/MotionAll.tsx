import {motion, MotionConfig} from "motion/react";

export default function MotionAll(){
    return(
        <MotionConfig transition={{
            duration: 3,
            type: "spring",
            bounce: 0.5,
        }}>
        
        <motion.img
            src = "/src/assets/vite.svg"
            alt = "vite.svc"
            animate={{rotate: 180}}/>
        
        <motion.img
            src = "/src/assets/vite.svg"
            alt = "vite.svc"
            initial = {{x: "100vw"}}
            animate={{x: "0vw"}}
            
            />
            </MotionConfig>
    );
}