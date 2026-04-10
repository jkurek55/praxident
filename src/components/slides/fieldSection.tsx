import React from "react";
import unit from '../../images/2.webp';

interface rowProps{
    children: React.ReactNode
}

const Row:React.FC<rowProps> = ({children}) => {
    return (
    <div className={`flex items-center
                    text-base xs:text-lg sm:text-xl md:text-2xl lg:text-4xl xl:text-5xl 2xl:text-7xl
                    gap-3 sm:gap-4`}>
        <div className={`flex-shrink-0 bg-orange-500 rounded-full
                        w-3 sm:w-5 md:w-6 lg:w-9 xl:w-10 2xl:w-12
                        h-3 sm:h-5 md:h-6 lg:h-9 xl:h-10 2xl:h-12
                        `}/>
        <div className="font-light">{children}</div>
    </div>
    )
}

const FieldSection: React.FC = () => {
    return (
        <section className="bg-white border-t-4 border-orange-500">
            <div className="flex flex-col md:flex-row">
                <div className={`flex flex-col gap-5 md:grid md:grid-rows-6 md:gap-0
                    py-10 px-4 md:py-24 md:pl-4 lg:pl-4 xl:pl-6 2xl:pl-8
                    w-full md:flex-1`}>
                    <Row>Stomatologia zachowawcza</Row>
                    <Row>Stomatologia dziecięca</Row>
                    <Row>Protetyka stomatologiczna</Row>
                    <Row>Endodoncja</Row>
                    <Row>Chirurgia stomatologiczna</Row>
                </div>
                <img className={"w-full md:w-1/2 object-contain"} src={unit} alt="unit" />
            </div>
        </section>
    )
}

export default FieldSection
