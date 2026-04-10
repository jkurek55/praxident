import React from "react";

const CustomFooter:React.FC = () => {
    return (
        <footer className="bg-gray-950 text-gray-400
        py-6 sm:py-8
        px-4 sm:px-10 md:px-12 lg:px-16 xl:px-24
        ">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                <div className="text-center sm:text-left">
                    <p className="text-white font-semibold text-sm tracking-widest mb-1">PRAXIDENT</p>
                    <p className="text-xs">Wojska Polskiego 1e, Strzelin</p>
                    <p className="text-xs">79 793 89 39 &nbsp;|&nbsp; 71 793 89 39</p>
                </div>
                <p className="text-xs">© {new Date().getFullYear()} Praxident. Wszelkie prawa zastrzeżone.</p>
            </div>
        </footer>
    )
}

export default CustomFooter
