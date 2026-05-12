import { motion } from 'framer-motion';

export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <motion.button
            {...props}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={
                `inline-flex items-center rounded-lg border border-transparent bg-indigo-600 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-sm hover:bg-indigo-700 focus:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all ${
                    disabled && 'opacity-25 pointer-events-none'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </motion.button>
    );
}
