
import CopyRight from "./Components/CopyRight/CopyRight";
import FeaturedWorks from "./Components/FeaturedWorks/FeaturedWorks";
import Navegation from "./Components/Navegation/Navegation";

import StartContent from "./Components/StartContent/StartContent";


export default function Home() {
  return (
    <div >
      <Navegation/>
      <StartContent/>
      <FeaturedWorks/>
      <CopyRight/>
    </div>
  );
}
