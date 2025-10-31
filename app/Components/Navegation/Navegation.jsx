'use client'
import { useIsMobile } from "@/app/hooks/use-mobile";
import { TextAlignJustify } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

function NavegationMobile(){
    return (
        <div className="flex justify-end p-3 mb-8 sm:hidden">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <TextAlignJustify className="cursor-pointer"/>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuGroup>
                        <DropdownMenuItem>
                            <a href="#">Works</a>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            
                            <a href="#">Blog</a>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            
                            <a href="#">Personal Projects</a>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            
                            <a href="#">Contact</a>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
            

        </div>
    )
}

function NavegationDesktop(){
    return (
        <nav className="hidden sm:flex justify-end sm:mt-6 sm:mr-14 sm:mb-32">
            <ul className="flex gap-4 font-heebo text-xl font-semibold">
                <li>
                    <a href="#">Works</a>
                </li>
                <li>
                    <a href="#">Blog</a>
                </li>
                <li>
                    <a href="#">Personal Projects</a>
                </li>
                <li>
                    <a href="#">Contacts</a>
                </li>
            </ul>
        </nav>
    ) 
}
export default function Navegation(params) {
    const isMobile = useIsMobile()
    return (
        <>
            {/* Mobile */}
            <NavegationMobile />
            {/* Desktop */}
            <NavegationDesktop />
            
        </>
    )
}