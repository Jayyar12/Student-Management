import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { motion } from 'framer-motion';

export default forwardRef(function TextInput(
    { type = 'text', className = '', isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <motion.input
            {...props}
            whileFocus={{ y: -1 }}
            transition={{ duration: 0.2 }}
            type={type}
            className={
                'rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 transition-all ' +
                className
            }
            ref={localRef}
        />
    );
});
