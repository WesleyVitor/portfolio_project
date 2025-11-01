import Image from "next/image";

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
        <div className="hidden sm:flex items-center justify-center sm:gap-96 sm:mt-36 sm:mx-28">
            <div>
                <h1 className="font-heebo max-w-xs font-bold text-3xl">{title}</h1>
                <p className="mt-4 max-w-xl text-muted-foreground text-justify">{description}</p>
            </div>
            <Image width={243} height={243} src="https://github.com/WesleyVitor.png" alt="Wesley Vitor's avatar" className="rounded-full" />
        </div>
    )
}

export default function StartContent(params) {
    const title = "Hi, I am Wesley, Software Engineer"
    const description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis."
    return (
        <>
            <StartContentMobile title={title} description={description}/>
            <StartContentDesktop title={title} description={description} />
        </>
    )
}