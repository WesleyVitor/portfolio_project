import Image from "next/image";

function FeaturedWorksMobile({works}) {
    return (
        <div className="sm:hidden flex flex-col items-center px-4 py-2 mx-3 ">
            <span className="font-heebo text-sm font-light leading-10 text-recent-posts-title ">Featured works</span>
            <div>
                {works.map((work) => (
                    <div key={work.id} className="pb-3 mt-3">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-heebo font-bold text-2xl">{work.title}</h2>
                        <div className="flex gap-3 items-center">
                                <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo text-sm">{work.year}</span>
                            <span className="text-muted-foreground">{work.tecnologies}</span>
                        </div>
                        <p className="text-muted-foreground text-justify">{work.decription} </p>

                    </div>
                    <hr/>
                </div>
                ))}
                
                
                
                
            </div>
        </div>
    )
}

function FeaturedWorksDesktop({works}) {
    return (
        
        <div className="hidden sm:flex flex-col items-center px-4 py-2">
            <span className="font-heebo text-xl font-light leading-10 text-recent-posts-title">Featured works</span>
            <div className="w-full max-w-1/2">
                {works.map((work)=> (
                    <div key={work.id} className="pb-3 mt-3">
                        <div className="flex flex-col gap-2">
                            <h2 className="font-heebo font-bold text-2xl">{work.title}</h2>
                            <div className="flex gap-3 items-center">
                                <span className="px-4 py-1 rounded-2xl bg-year-work text-white text-bold font-heebo text-sm">{work.year}</span>
                                <span className="text-muted-foreground">{work.tecnologies}</span>
                            </div>
                            <p className="text-muted-foreground text-justify">{work.decription}</p>

                        </div>
                        <hr/>
                    </div>
                ))}
                
                
                
                
            </div>
        </div>
    )
}

export default function FeaturedWorks(params) {
    const works = [
        {
            "id": 1,
            "title": "Software Engineer at Closeer",
            "decription": `
                I have experience in backend development with Python and Django, focusing on building and maintaining 
                robust RESTful APIs for web and mobile applications. I have worked on payment integrations, 
                implementing subscription flows via boleto, PIX, and credit card through Starkbank and Vindi. 
                My work also involves performance optimization, reducing N+1 queries and improving critical endpoints to ensure scalability. 
                I have solid experience with documentation and observability, maintaining up-to-date technical documentation and adding strategic 
                logs for efficient traceability. In terms of architecture and cloud, I have worked with microservices running on Kubernetes and Google Cloud. Additionally, 
                
            `,
            "year": "2023 - Current",
            "tecnologies": "Django | Python"
        },
        {
            "id":2,
            "title":"Entry Level Backend Developer at Bxblue",
            "decription": `
                During a project organized by Finatec called Lift Learning, I had the opportunity to work alongside academia, 
                large companies, and renowned entrepreneurs known for developing innovative solutions. As a entry level developer 
                in the program, I collaborated with a team to build a video contract product that was successfully deployed to 
                production and used by real users to solve real-world problems.
            `,
            "year":"2020",
            "tecnologies":"RubyOnRails | Ruby"
        }
    ]
    return (
        <>
            <FeaturedWorksMobile works={works}/>
            <FeaturedWorksDesktop works={works}/>
        </>
    )
}