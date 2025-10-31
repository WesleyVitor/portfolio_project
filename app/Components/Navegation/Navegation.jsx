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
        <div className="flex justify-end p-3 mb-8">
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
        <div>
            OI
        </div>
    ) 
}
export default function Navegation(params) {
    const isMobile = useIsMobile()
    return (
        <>
            {isMobile ? <NavegationMobile/> : <NavegationDesktop/>}
        </>
    )
}