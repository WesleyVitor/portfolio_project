import Image from "next/image";

function RecentPostsMobile() {
    return (
        <div className="flex flex-col items-center gap-1 mt-12 pb-6 bg-background-secondary sm:hidden">
            <span className="font-heebo text-sm font-light leading-10 text-recent-posts-title pt-2">Recent Posts</span>
            <div>
                <div className="flex flex-col gap-1 bg-white p-4 m-3 rounded-lg cursor-pointer">
                    <h2 className="font-heebo font-bold leading-6 text-2xl">Making a design system from scratch</h2>
                    <div className="flex items-center gap-2">
                        <span className="font-heebo text-sm font-light leading-6">12 Feb 2020</span>
                        <span className="font-heebo text-sm font-light leading-6">|</span>
                        <span className="font-heebo text-sm font-light leading-6">Design, Pattern</span>

                    </div>
                    <p className="text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis.</p>
                </div>
                <div className="flex flex-col gap-2 bg-white p-4 m-3 rounded-lg cursor-pointer">
                    <h2 className="font-heebo font-bold leading-6 text-2xl">Creating pixel perfect icons in Figma</h2>
                    <div className="flex items-center gap-2">
                        <span className="font-heebo text-sm font-light leading-6">12 Feb 2020</span>
                        <span className="font-heebo text-sm font-light leading-6">|</span>
                        <span className="font-heebo text-sm font-light leading-6">Design, Pattern</span>

                    </div>
                    <p className="text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis.</p>
                </div>
                
            </div>
            <button className="font-heebo text-sm font-light text-recent-posts-button cursor-pointer">View All</button>
        </div>
    )
}

function RecentPostsDesktop() {
    return (
        <div className="hidden sm:flex flex-col mt-12 items-center justify-center bg-background-secondary">
            <div className="flex w-full justify-between max-w-1/2">
                <span className="font-heebo text-sm font-light leading-10 text-recent-posts-title pt-2">Recent Posts</span>
                <button className="font-heebo text-sm font-light text-recent-posts-button cursor-pointer">View All</button>
            </div>
            
            <div className="flex">
                <div className="flex flex-col gap-1 bg-white p-4 m-3 rounded-lg cursor-pointer max-w-sm">
                    <h2 className="font-heebo font-bold leading-6 text-2xl">Making a design system from scratch</h2>
                    <div className="flex items-center gap-2">
                        <span className="font-heebo text-sm font-light leading-6">12 Feb 2020</span>
                        <span className="font-heebo text-sm font-light leading-6">|</span>
                        <span className="font-heebo text-sm font-light leading-6">Design, Pattern</span>

                    </div>
                    <p className="text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis.</p>
                </div>
                <div className="flex flex-col gap-2 bg-white p-4 m-3 rounded-lg cursor-pointer max-w-sm">
                    <h2 className="font-heebo font-bold leading-6 text-2xl">Creating pixel perfect icons in Figma</h2>
                    <div className="flex items-center gap-2">
                        <span className="font-heebo text-sm font-light leading-6">12 Feb 2020</span>
                        <span className="font-heebo text-sm font-light leading-6">|</span>
                        <span className="font-heebo text-sm font-light leading-6">Design, Pattern</span>

                    </div>
                    <p className="text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis.</p>
                </div>

            </div>
            
            
            
        </div>
    )
}

export default function RecentPosts(params) {
    const title = "Hi, I am Wesley, Software Engineer"
    const description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis."
    return (
        <>
            <RecentPostsMobile />
            <RecentPostsDesktop />
        </>
    )
}