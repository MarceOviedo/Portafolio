
import React, { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> & {
    Header: React.FC<{ children: ReactNode }>;
    Title: React.FC<{ children: ReactNode }>;
    Content: React.FC<{ children: ReactNode }>;
} = ({ children, className = '' }) => {
    return (
        <div className={`bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl shadow-lg overflow-hidden ${className}`}>
            {children}
        </div>
    );
};

const Header: React.FC<{ children: ReactNode }> = ({ children }) => (
    <div className="p-5 border-b border-gray-700 flex items-center gap-3 bg-gray-800/30">
        {children}
    </div>
);

const Title: React.FC<{ children: ReactNode }> = ({ children }) => (
    <h3 className="text-xl font-bold text-white">{children}</h3>
);

const Content: React.FC<{ children: ReactNode }> = ({ children }) => (
    <div className="p-6">
        {children}
    </div>
);

Card.Header = Header;
Card.Title = Title;
Card.Content = Content;

export { Card };
