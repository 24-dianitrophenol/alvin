import { ReactNode } from 'react';

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

const AnimatedBorder = ({ children, className = '', containerClassName = '' }: AnimatedBorderProps) => {
  return (
    <div className={`relative p-[3px] overflow-hidden rounded-3xl ${containerClassName}`}>
      <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#f97316_0%,#f43f5e_25%,#f59e0b_50%,#f97316_75%,#f43f5e_100%)] opacity-0" />
      <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#f97316_0%,#f43f5e_25%,#f59e0b_50%,#f97316_75%,#f43f5e_100%)]" />
      <div className={`relative bg-white h-full w-full rounded-[21px] ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default AnimatedBorder;
