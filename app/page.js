
import Navegation from "./Components/Navegation/Navegation";
import RecentPosts from "./Components/RecentPosts/RecentPosts";
import StartContent from "./Components/StartContent/StartContent";


export default function Home() {
  return (
    <div >
      <Navegation/>
      <StartContent/>
      <RecentPosts/>
      <div>
        Work
      </div>
      <div>
        Contato
      </div>
    </div>
  );
}
