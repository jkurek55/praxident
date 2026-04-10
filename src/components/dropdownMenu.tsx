import React from "react";


interface dropdownMenuProps{
    children: React.ReactNode
    ref: React.Ref<HTMLDivElement | null>
    className?: string
    relativeY: number
}


const DropdownMenu: React.FC<dropdownMenuProps> = ({children, className, ref}) => {
    return (
        <div ref={ref} className={`absolute top-full right-0 w-56
            bg-white shadow-lg border border-gray-100 xl:hidden`}>
            <div className={`flex flex-col ${className}`}>
                {children}
            </div>
        </div>
    )
}

export default DropdownMenu
