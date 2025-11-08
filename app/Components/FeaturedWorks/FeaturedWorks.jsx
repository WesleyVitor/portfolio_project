import Image from "next/image";

function FeaturedWorksMobile({ works, section_name }) {
    return (
        <div className="sm:hidden flex flex-col items-center px-4 py-2 mx-3 ">
            <span className="font-heebo text-sm font-light leading-10 text-recent-posts-title ">{section_name}</span>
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

function FeaturedWorksDesktop({ works, section_name }) {
    return (
        
        <div className="hidden sm:flex flex-col items-center px-4 py-2">
            <span className="font-heebo text-xl font-light leading-10 text-recent-posts-title">{section_name}</span>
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

export default function FeaturedWorks({ content, section_name }) {
    
    return (
        <>
            <FeaturedWorksMobile works={content} section_name={section_name}/>
            <FeaturedWorksDesktop works={content} section_name={section_name}/>
        </>
    )
}