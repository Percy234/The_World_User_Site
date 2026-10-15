import React, { createContext, useContext } from 'react';
import { Box } from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';

const SwitchContext = createContext({
    checked: false,
    onCheckedChange: () => {},
    size: 'lg',
    disabled: false,
});

export const SwitchRoot = ({
    checked = false,
    onCheckedChange,
    size = 'lg',
    disabled = false,
    children,
    ...props
}) => {
    const handleToggle = (e) => {
        if (disabled) return;
        e.preventDefault();
        onCheckedChange?.({ checked: !checked });
    };

    const handleKeyDown = (e) => {
        if (disabled) return;
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            onCheckedChange?.({ checked: !checked });
        }
    };

    return (
        <SwitchContext.Provider value={{ checked, onCheckedChange, size, disabled }}>
            <Box
                as="label"
                display="inline-flex"
                alignItems="center"
                cursor={disabled ? 'not-allowed' : 'pointer'}
                userSelect="none"
                onClick={handleToggle}
                onKeyDown={handleKeyDown}
                role="switch"
                aria-checked={checked}
                tabIndex={disabled ? -1 : 0}
                outline="none"
                borderRadius="full"
                _focusVisible={{
                    outline: '2px solid #16a34a',
                    outlineOffset: '2px',
                    borderRadius: 'full',
                }}
                {...props}
            >
                {children}
            </Box>
        </SwitchContext.Provider>
    );
};

export const SwitchHiddenInput = () => {
    const { checked, disabled } = useContext(SwitchContext);
    return (
        <input
            type="checkbox"
            checked={checked}
            disabled={disabled}
            onChange={() => {}}
            tabIndex={-1}
            style={{
                border: 0,
                clip: 'rect(0 0 0 0)',
                height: '1px',
                margin: '-1px',
                overflow: 'hidden',
                padding: 0,
                position: 'absolute',
                width: '1px',
                whiteSpace: 'nowrap',
            }}
        />
    );
};

export const SwitchControl = ({ children, ...props }) => {
    const { checked } = useContext(SwitchContext);

    return (
        <motion.div
            initial={false}
            animate={{
                backgroundColor: checked ? '#166534' : '#e2e8f0',
                borderColor: checked ? '#15803d' : '#94a3b8',
            }}
            transition={{
                duration: 0.6,
                ease: [0.4, 0, 0.2, 1],
            }}
            style={{
                display: 'flex',
                alignItems: 'center',
                width: '54px',
                height: '28px',
                padding: '3px',
                borderRadius: '9999px',
                border: '2px solid',
                boxShadow: 'none',
                position: 'relative',
                boxSizing: 'border-box',
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export const SwitchThumb = ({ children, ...props }) => {
    const { checked } = useContext(SwitchContext);

    // Track width: 54px, borders: 4px, padding: 6px -> inner width = 44px.
    // Thumb width: 20px -> travel = 44 - 20 = 24px.
    const travel = 24;

    return (
        <motion.div
            initial={false}
            animate={{
                x: checked ? travel : 0,
                backgroundColor: '#ffffff',
                borderColor: checked ? '#15803d' : '#94a3b8',
            }}
            transition={{
                type: 'spring',
                stiffness: 240,
                damping: 24,
                mass: 0.8,
            }}
            style={{
                width: '20px',
                height: '20px',
                borderRadius: '9999px',
                border: '1px solid',
                boxShadow: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxSizing: 'border-box',
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export const SwitchThumbIndicator = ({ fallback, children }) => {
    const { checked } = useContext(SwitchContext);

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.div
                key={checked ? 'dark' : 'light'}
                initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
                transition={{
                    duration: 0.45,
                    ease: [0.4, 0, 0.2, 1],
                }}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '13px',
                    color: checked ? '#0f172a' : '#b45309',
                    lineHeight: 1,
                }}
            >
                {checked ? children : fallback}
            </motion.div>
        </AnimatePresence>
    );
};

export const Switch = {
    Root: SwitchRoot,
    HiddenInput: SwitchHiddenInput,
    Control: SwitchControl,
    Thumb: SwitchThumb,
    ThumbIndicator: SwitchThumbIndicator,
};

export default Switch;
