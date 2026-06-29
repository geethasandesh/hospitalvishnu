import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { tapScale } from "../../lib/motion";

const buttonStyles = {
  primary:
    "bg-hospital-600 text-white hover:bg-hospital-700 shadow-sm shadow-hospital-600/20",
  secondary:
    "border border-hospital-200 bg-white text-hospital-700 hover:bg-hospital-50",
  outline:
    "border border-white/30 bg-transparent text-white hover:bg-white/10",
};

const sizes = {
  sm: "px-3 py-2 text-sm sm:px-4",
  md: "px-5 py-2.5 text-sm sm:px-6",
  lg: "px-6 py-3 text-sm sm:px-7 sm:text-base",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
  type = "button",
  onClick,
  ...props
}) {
  const widthClass = fullWidth ? "w-full" : "";
  const classes = `inline-flex items-center justify-center rounded-lg font-semibold transition-colors duration-200 ${buttonStyles[variant]} ${sizes[size]} ${widthClass} ${className}`;

  if (to) {
    return (
      <motion.div {...tapScale} className={`inline-flex ${fullWidth ? "w-full" : ""}`}>
        <Link to={to} className={classes} onClick={onClick} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        onClick={onClick}
        {...tapScale}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      {...tapScale}
      {...props}
    >
      {children}
    </motion.button>
  );
}
