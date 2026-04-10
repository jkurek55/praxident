import React from "react";


const ContactSection:React.FC = () => {
    return (
        <section className="bg-gray-900 text-white
        py-8 sm:py-10 md:py-14 lg:py-20
        ">
            <div className="flex flex-col sm:flex-row items-center justify-between
            px-4 xs:px-8 sm:px-10 md:px-12 lg:px-16 xl:px-24
            gap-4 sm:gap-0
            ">
                <div className="font-sans font-bold
                text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-5xl 2xl:text-6xl
                ">Zapraszamy do kontaktu!</div>
                <div className="flex items-center
                 gap-2 xs:gap-4
                 text-lg xs:text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-4xl
                font-sans
                ">
                    <div className="bg-orange-500 rounded text-white font-semibold
                    p-1 xs:p-1 md:p-2 lg:p-3 xl:p-4 2xl:p-5
                    ">79 793 89 39</div>
                    <div className="bg-gray-700 rounded text-gray-300
                    p-1 xs:p-1 md:p-2 lg:p-3 xl:p-4 2xl:p-5
                    ">SMS</div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection
