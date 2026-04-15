import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({ variant = "primary", children, className = "", ...props }) => {
  const variants = {
    primary: "btn-saas btn-saas-primary",
    lemon: "btn-saas btn-saas-lemon",
    outline: "btn-saas btn-saas-outline",
    ghost: "btn-saas bg-transparent text-slate-500 hover:text-black hover:bg-slate-50",
  };

  const Component = props.onClick || props.type === "submit" ? motion.button : motion.div;

  return (
    <Component
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${variants[variant] || variants.primary} ${className} cursor-pointer`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
