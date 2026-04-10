import React from "react";



interface headerRowProps{
    children: React.ReactNode
    className?: string
}

const HeaderRow: React.FC<headerRowProps> = ({children, className}) => {
    return (
        <header className={`sticky top-0 z-50 flex justify-between items-center
            bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100
            px-4 sm:px-6 lg:px-12 py-3
            ${className}`}>
            {children}
        </header>
    )
}

export default HeaderRow