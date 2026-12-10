import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
type ButtonProp = {
  icon?: ReactNode;
  children: ReactNode;
  style: "primary" | "secondary";
  path?: string;
};

const Button = ({ icon, children, style, path }: ButtonProp) => {
  const styles = {
    primary: "px-3 py-2 bg-blue-600 text-white rounded-2xl hover:bg-blue-700",
    secondary:
      "px-3 py-2 border border-blue-600 text-blue-600 hover:border-blue-700 rounded-2xl",
  };
  return (
    <>
      <NavLink to={`/${path}`}>
        <motion.button
          whileTap={{ scale: 0.8 }}
          className={`flex items-center gap-2 ${styles[style]}`}
        >
          {icon}
          {children}
        </motion.button>
      </NavLink>
    </>
  );
};

export default Button;
