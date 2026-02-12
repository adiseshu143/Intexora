'use client'

import React, { useState } from "react";
import Image from "next/image";
import plus from "../../../public/accordion/plusIcon.svg";
import minus from "../../../public/accordion/minusIcon.svg";

interface AccordionProps {
    number?: string;
    title: string;
    description: string;
    className?: string;
    classNameTitle?: string;
    classNameDescription?: string;
    classNameNumber?: string;
    classNameContainerTitle?: string;
    classNameContainerTitleAndButton?: string;
    classNameOpen?: string;
    classNameIcon?: string;
    classNameLine?: string;
}

export const Accordion :React.FC<AccordionProps> = ({title, description, className = '', classNameTitle = '', classNameIcon = '',
    classNameDescription = '', classNameNumber = '', number, classNameContainerTitle='', classNameContainerTitleAndButton = '', classNameOpen='', 
    classNameLine=''
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className={`${className} ${isOpen ? classNameOpen : ""}`.trim()} >
            <section className={`${classNameContainerTitleAndButton} ${isOpen ? classNameOpen : ''}`.trim()}>
                <div className={classNameContainerTitle}>
                {number && number.split('\n').map((line, i) => (
                    <div key={i} className={classNameNumber}>
                        {line}
                    </div>
                ))} 

                {title.split('\n').map((line, i) => (
                    <div key={i} className={classNameTitle}>
                        {line}
                    </div>
                ))}
                </div>
                <button onClick={() => setIsOpen((prev) => !prev)} aria-expanded={isOpen}>
                    <Image className={classNameIcon} src={isOpen ? minus : plus} alt="Plus icon" width={58} height={58} priority />
                </button> 
            </section>
            <div className={classNameDescription} aria-hidden={!isOpen}>
                <div>
                {description.split('\n').map((line, i) => (
                        // <span className={classNameLine}/>
                        <p key={i}>{line}</p>
                ))}
                </div>
            </div>
        </section>
    )   
}

export default Accordion;
