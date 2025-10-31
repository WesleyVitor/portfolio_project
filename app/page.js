import Image from "next/image";
import Navegation from "./Components/Navegation/Navegation";


export default function Home() {
  return (
    <div >
      <Navegation/>
      
      <div>
        Entrada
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
