import Image from "next/image";
import Navegation from "./Components/Navegation/Navegation";


export default function Home() {
  return (
    <div >
      <Navegation/>
      
      <div className="hidden flex flex-col items-center justify-center">
        <Image width={174} height={180} src="https://github.com/WesleyVitor.png" alt="Wesley Vitor's avatar" className="rounded-full"/>  
        <h1 className="font-heebo font-bold text-3xl mt-8 px-10 text-center">Hi, I am Wesley, Software Engineer</h1>    
        <p className="mt-4 max-w-xl px-6 text-center text-muted-foreground">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi dictum, mauris eget semper vulputate, dolor sapien dictum urna, vitae rhoncus turpis erat non turpis.
        </p>
      </div>
      <div>
        Posts Recentes
      </div>
      <div>
        Work
      </div>
      <div>
        Contato
      </div>
    </div>
  );
}
