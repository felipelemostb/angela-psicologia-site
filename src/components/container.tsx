import { ReactNode } from 'react';

type ContainerProps = {
    children: ReactNode;
    className?: string;
};

export function Container({ children, className = '' }: ContainerProps) {
    return (
        <div className={`container-px mx-auto max-w-6xl ${className}`}>
            {children}
        </div>
    );
}
