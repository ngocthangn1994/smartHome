import type { ReactNode } from "react";

type BadgeProp = {
  icon?: ReactNode;
  children: ReactNode;
  style: "primary" | "secondary";
  options?: string;
};

const Badge = ({ icon, children, style, options }: BadgeProp) => {
  const styles = {
    primary: "text-blue-600 px-3 py-2",
    secondary: "text-slate-900 px-3 py-2",
  };
  return (
    <>
      <span className={`flex items-center gap-3 ${options} ${styles[style]}`}>
        {icon}
        {children}
      </span>
    </>
  );
};

export default Badge;
