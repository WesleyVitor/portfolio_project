import Image from "next/image";
import Link from "next/link";
function StartContentMobile({title, description}) {
    return (
        <div className="flex flex-col items-center justify-center sm:hidden">
            <Image width={174} height={180} src="https://github.com/WesleyVitor.png" alt="Wesley Vitor's avatar" className="rounded-full" />
            <h1 className="font-heebo font-bold text-3xl mt-8 px-10 text-center">{title}</h1>
            <p className="mt-4 max-w-xl px-6 text-center text-muted-foreground">{description}</p>
        </div>
    )
}

function StartContentDesktop({title, description}) {
    return (
        <div className="hidden sm:flex items-center gap-36 justify-center ">
            <div>
                <h1 className="font-heebo max-w-xs font-bold text-3xl">{title}</h1>
                <p className="mt-4 max-w-xl text-muted-foreground text-justify">{description}</p>
                <div className="flex items-center justify-start gap-2 mt-12 pb-6">
                    <Link target="_blank" href="https://www.linkedin.com/in/wesleydemorais/" className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo cursor-pointer">
                        Linkedin
                    </Link>
                    <Link target="_blank" href="https://github.com/WesleyVitor" className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo cursor-pointer">
                        Github
                    </Link>
                    <Link target="_blank" href="https://medium.com/@wesleydemorais" className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo cursor-pointer">
                        Medium
                    </Link>
                    <Link target="_blank" href="https://dev.to/wesleymorais" className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo cursor-pointer">
                        Dev.to
                    </Link>
                </div>
            </div>
            <Image width={243} height={243} src="https://github.com/WesleyVitor.png" alt="Wesley Vitor's avatar" className="rounded-full" />
        </div>
    )
}

export default function StartContent(params) {
    const title = "Hi, I am Wesley, Software Engineer"
    const description = `
    I am a backend developer passionate about using technology to solve real-world problems.\n
    Experienced with Python, Django, and PostgreSQL.
    Currently exploring applied AI (GenAI, RAG, LLMs) and sharing insights through technical writing.\n
    `
    return (
        <>
            <StartContentMobile title={title} description={description}/>
            <StartContentDesktop title={title} description={description} />
        </>
    )
}