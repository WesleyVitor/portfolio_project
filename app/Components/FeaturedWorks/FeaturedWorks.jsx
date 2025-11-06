import Image from "next/image";

function FeaturedWorksMobile() {
    return (
        <div className="sm:hidden flex flex-col items-center px-4 py-2 mx-3 ">
            <span className="font-heebo text-sm font-light leading-10 text-recent-posts-title ">Featured works</span>
            <div>
                <div className="pb-3 mt-3">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-heebo font-bold text-2xl">Designing Dashboards</h2>
                        <div className="flex gap-3 items-center">
                            <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo">2020</span>
                            <span className="text-muted-foreground">Dashboard</span>
                        </div>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora doloremque optio, ea eius deleniti natus minus numquam.</p>

                    </div>
                </div>
                <hr/>
                <div className="pb-3 mt-3">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-heebo font-bold text-2xl">Designing Dashboards</h2>
                        <div className="flex gap-3 items-center">
                            <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo">2020</span>
                            <span className="text-muted-foreground">Dashboard</span>
                        </div>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora doloremque optio, ea eius deleniti natus minus numquam.</p>

                    </div>
                </div>
                <hr />
                <div className="pb-3 mt-3">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-heebo font-bold text-2xl">Designing Dashboards</h2>
                        <div className="flex gap-3 items-center">
                            <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo">2020</span>
                            <span className="text-muted-foreground">Dashboard</span>
                        </div>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora doloremque optio, ea eius deleniti natus minus numquam.</p>

                    </div>
                </div>
                <hr />
                
                
            </div>
        </div>
    )
}

function FeaturedWorksDesktop() {
    return (
        
        <div className="hidden sm:flex flex-col items-center px-4 py-2">
            <span className="font-heebo text-sm font-light leading-10 text-recent-posts-title w-full max-w-1/2">Featured works</span>
            <div className="w-full max-w-1/2">
                <div className="pb-3 mt-3">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-heebo font-bold text-2xl">Designing Dashboards</h2>
                        <div className="flex gap-3 items-center">
                            <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo">2020</span>
                            <span className="text-muted-foreground">Dashboard</span>
                        </div>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora doloremque optio, ea eius deleniti natus minus numquam.</p>

                    </div>
                </div>
                <hr/>
                <div className="pb-3 mt-3">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-heebo font-bold text-2xl">Designing Dashboards</h2>
                        <div className="flex gap-3 items-center">
                            <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo">2020</span>
                            <span className="text-muted-foreground">Dashboard</span>
                        </div>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora doloremque optio, ea eius deleniti natus minus numquam.</p>

                    </div>
                </div>
                <hr />
                <div className="pb-3 mt-3">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-heebo font-bold text-2xl">Designing Dashboards</h2>
                        <div className="flex gap-3 items-center">
                            <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo">2020</span>
                            <span className="text-muted-foreground">Dashboard</span>
                        </div>
                        <p className="text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora doloremque optio, ea eius deleniti natus minus numquam.</p>

                    </div>
                </div>
                <hr />
                
                
            </div>
        </div>
    )
}

export default function FeaturedWorks(params) {
    const title = "Hi, I am Wesley, Software Engineer"
    const description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis."
    return (
        <>
            <FeaturedWorksMobile />
            <FeaturedWorksDesktop />
        </>
    )
}