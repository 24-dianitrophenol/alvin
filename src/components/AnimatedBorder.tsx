import { ReactNode } from 'react';

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

const AnimatedBorder = ({ children, className = '', containerClassName = '' }: AnimatedBorderProps) => {
  return (
    <div className={`relative p-[2.5px] overflow-hidden rounded-3xl ${containerClassName}`}>
      <div className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#059669_0%,#22c55e_25%,#14b8a6_50%,#34d399_75%,#059669_100%)]" />
      <div className={`relative bg-white h-full w-full rounded-[21px] ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default AnimatedBorder;
