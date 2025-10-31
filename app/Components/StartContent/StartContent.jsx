import Image from "next/image";

function StartContentMobile() {
    return (
        <div className="flex flex-col items-center justify-center sm:hidden">
            <Image width={174} height={180} src="https://github.com/WesleyVitor.png" alt="Wesley Vitor's avatar" className="rounded-full" />
            <h1 className="font-heebo font-bold text-3xl mt-8 px-10 text-center">Hi, I am Wesley, Software Engineer</h1>
            <p className="mt-4 max-w-xl px-6 text-center text-muted-foreground">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis.
            </p>
        </div>
    )
}

function StartContentDesktop() {
    return (
        <div className="hidden sm:flex items-center justify-center sm:mx-28 sm:mt-36 sm:gap-10">
            <div>
                <h1 className="font-heebo max-w-xs font-bold text-3xl">Hi, I am Wesley, Software Engineer</h1>
                <p className="mt-4 max-w-xl text-muted-foreground text-justify">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis.
                </p>
            </div>
            <Image width={243} height={243} src="https://github.com/WesleyVitor.png" alt="Wesley Vitor's avatar" className="rounded-full" />
        </div>
    )
}

export default function StartContent(params) {
    
    return (
        <>
            <StartContentMobile/>
            <StartContentDesktop/>
        </>
    )
}