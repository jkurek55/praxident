import React from "react";

interface buttonProps{
    onClick?: () => void
    children: React.ReactNode
}

export const Button: React.FC<buttonProps> = ({onClick, children}) => {
    return (
        <button onClick={onClick} className={
            `flex items-center justify-center px-4 py-2 cursor-pointer
            font-medium tracking-widest text-sm
            hover:text-orange-500 transition-colors`
            }>
            {children}
        </button>
    )
}

export const DashedButton: React.FC<buttonProps> = ({onClick, children}) => {
    return (
        <button onClick={onClick} className={
            `flex items-center justify-center px-4 py-2
            border-dashed border-2 border-black cursor-pointer
            font-medium tracking-widest text-sm
            hover:border-orange-500 hover:text-orange-500 transition-colors`
            }>
            {children}
        </button>
    )
}

export const BlackButton: React.FC<buttonProps> = ({onClick, children}) => {
    return (
        <button onClick={onClick} className={
            `flex items-center justify-center text-white bg-black rounded px-4 py-2 cursor-pointer
            font-medium tracking-widest text-sm
            hover:bg-orange-500 transition-colors`
            }>
            {children}
        </button>
    )
}
