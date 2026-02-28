import type { HTMLAttributes, ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    title?: string;
}

export const Card = ({ children, className, title, ...props }: CardProps) => {
    return (
        <div
            className={cn("card-enter bg-white dark:bg-black rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300", className)}
            {...props}
        >
            {title && (
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
                    <h3 className="text-lg font-semibold text-black dark:text-white">{title}</h3>
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
        </div>
    );
};
