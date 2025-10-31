
import Navegation from "./Components/Navegation/Navegation";
import StartContent from "./Components/StartContent/StartContent";


export default function Home() {
  return (
    <div >
      <Navegation/>
      
      <StartContent/>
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
