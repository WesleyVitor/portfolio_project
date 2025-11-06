
import Link from "next/link";

export default function Contacts(params) {
    
    return (
        <div className="flex items-center justify-center gap-2 mt-12 pb-6">
            <Link target="_blank" href="https://www.linkedin.com/in/wesleydemorais/" className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo cursor-pointer">
                Linkedin
            </Link>
            <Link target="_blank" href="https://github.com/WesleyVitor" className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo cursor-pointer">
                Github
            </Link>
        </div>
    )
}