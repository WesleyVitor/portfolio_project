'use client'


function NavegationMobile(){
    return (
        <div className="flex justify-end p-3 mb-8 sm:hidden">
        </div>
    )
}

function NavegationDesktop(){
    return (
        <nav className="hidden sm:flex justify-end sm:mt-6 sm:mr-14 sm:mb-32">
        </nav>
    ) 
}
export default function Navegation(params) {
    
    return (
        <>
            {/* Mobile */}
            <NavegationMobile />
            {/* Desktop */}
            <NavegationDesktop />
            
        </>
    )
}